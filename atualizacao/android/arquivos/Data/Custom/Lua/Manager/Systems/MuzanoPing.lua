-- MUZANO: Ping real com o GameServer (pacote 162). A cada 2 s manda "1-nome-index"; o servidor responde
-- "2-nome-index" e o tempo de ida e volta fica em MuzanoPingMs (a barra de baixo, em C++, le essa variavel).
-- -1 = sem resposta ainda.
MuzanoPingMs = -1

local P = { Packet = 162, Enviado = nil, Ultimo = 0, Intervalo = 2.0, Limite = 5.0 }

local function Agora() return os.clock() end
-- 1.0.6: avisa a plataforma no ping (W = Windows, A = Android) para o MuZano Admin. O servidor aceita com e sem o final.
local PLAT = ((os.getenv("ANDROID_ROOT") or os.getenv("ANDROID_DATA")) and "A") or "W"

function P.Tick()
    local idx = UserGetIndex()
    if idx == nil then return end
    local t = Agora()
    if P.Enviado ~= nil then
        if t - P.Enviado < P.Limite then return end
        MuzanoPingMs = -1 -- MUZANO: sem resposta em 5 s -> a barra usa o ping real do TCP medido pelo Windows (antes travava em 999)
    elseif t - P.Ultimo < P.Intervalo then
        return
    end
    local pn = string.format("1-%s-%s-%s", UserGetName(), idx, PLAT)
    CreatePacket(pn, P.Packet)
    SendPacket(pn)
    ClearPacket(pn)
    P.Enviado = t
    P.Ultimo = t
end

function P.Protocol(Packet, PacketName)
    if Packet ~= P.Packet then return false end
    if PacketName ~= string.format("2-%s-%s", UserGetName(), UserGetIndex()) then return false end
    ClearPacket(PacketName)
    if P.Enviado ~= nil then
        local ms = math.floor((Agora() - P.Enviado) * 1000 + 0.5)
        if ms < 1 then ms = 1 end
        MuzanoPingMs = ms
        P.Enviado = nil
    end
    return true
end

InterfaceController.AfterMainProc(P.Tick)
InterfaceController.ClientProtocol(P.Protocol)

return P