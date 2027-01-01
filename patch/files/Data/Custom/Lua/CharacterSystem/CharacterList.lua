OpenFolder("Definitions")

-- MUZANO: selecao de personagem montada com as imagens do "Select Char do MuZano" (23 PNG)
--   topo     : logo MUZANO
--   esquerda : painel SELECIONAR PERSONAGEM (cartao da classe em cada slot) + CRIAR PERSONAGEM
--   direita  : painel de atributos da classe escolhida (descricao + barras)
--   embaixo  : ENTRAR NO JOGO (centro) e botoes redondos (configuracoes, ranking, trofeu, excluir, voltar)

local MAX_CHARACTER_LIST = 5

local MOUNT_ADD_SIZE = 0.40
local FLYING_ADD_SIZE = 0.20
local FLYING_ADD_HEIGHT = 80.0

-- posicao do personagem escolhido (em cima da plataforma do cenario)
local POS_X, POS_Y, POS_Z = 7320.0, 19593.0, 60.0 -- MUZANO: igual ao ZzzScene.cpp (SELECT_CHAR_HEIGHT)
local ESCALA = 2.2 -- MUZANO: igual ao ZzzScene.cpp (SELECT_CHAR_SCALE)

local IMG = {}

CHARACTER_LIST_MESSAGES = {}
CHARACTER_LIST_MESSAGES['Por'] = { [1] = 'Slot vazio' }
CHARACTER_LIST_MESSAGES['Eng'] = { [1] = 'Slot vazio' } -- MUZANO: servidor brasileiro (o cliente roda em Eng)
CHARACTER_LIST_MESSAGES['Spn'] = { [1] = 'Espacio vac\237o' }

-- Classes: cartao, descricao e perfil (Forca, Agilidade, Vitalidade, Energia de 0 a 1)
local CLASSES = {
	{chave = {"Knight"}, cartao = "bk",
		desc = {"Guerreiro de for\231a incompar\225vel,", "especialista em combate corpo a", "corpo e dom\237nio de armas pesadas."},
		barras = {0.90, 0.60, 0.70, 0.30}},
	{chave = {"Wizard", "Soul Master", "Grand Master"}, cartao = "dw",
		desc = {"Mestre das artes arcanas, destr\243i", "grupos de inimigos com magias", "devastadoras \224 dist\226ncia."},
		barras = {0.25, 0.45, 0.45, 0.95}},
	{chave = {"Elf", "Muse"}, cartao = "elf",
		desc = {"Arqueira \225gil e precisa, com magias", "de suporte que fortalecem todo", "o grupo nas batalhas."},
		barras = {0.45, 0.90, 0.50, 0.60}},
	{chave = {"Gladiator", "Duel Master"}, cartao = "mg",
		desc = {"Combina espada e magia, unindo a", "for\231a do guerreiro ao poder", "destruidor do mago."},
		barras = {0.80, 0.55, 0.60, 0.75}},
	{chave = {"Lord", "Emperor"}, cartao = "dl",
		desc = {"L\237der nato que comanda o Dark", "Horse e o Dark Raven e fortalece", "toda a sua guild."},
		barras = {0.75, 0.50, 0.55, 0.55}},
	{chave = {"Summoner", "Bloody", "Dimension"}, cartao = "dw",
		desc = {"Invoca criaturas e lan\231a maldi\231\245es", "que enfraquecem e destroem", "os inimigos."},
		barras = {0.30, 0.50, 0.50, 0.90}},
	{chave = {"Fighter", "Fist"}, cartao = "bk",
		desc = {"Lutador de punhos poderosos,", "resistente e especialista em", "golpes r\225pidos e brutais."},
		barras = {0.85, 0.60, 0.80, 0.30}},
}
local BARRAS = { "For\231a", "Agilidade", "Vitalidade", "Energia" }
-- tamanho original das imagens (px)
local TAM = {
	logo = {532, 281}, painel = {317, 508}, info = {322, 548}, criar = {370, 83}, entrar = {516, 137},
	bar = {{370, 56}, {370, 52}, {370, 53}, {370, 56}}, btn = {104, 106}, sil = {58, 50},
}

local function ClasseDe(index)
	local nome = GetClassName(CharacterGetFullClass(index)) or ""
	for _, c in ipairs(CLASSES) do
		for _, k in ipairs(c.chave) do
			if string.find(nome, k, 1, true) then return c, nome end
		end
	end
	return CLASSES[1], nome
end

local function Carrega(nome) return LoadImageByDir("Custom\\Interface\\" .. nome .. ".tga") end

function StartLoadImages()
	IMG.logo = Carrega("cs_logo")
	IMG.painel = Carrega("cs_painel")
	IMG.info = Carrega("cs_info")
	IMG.criar = Carrega("cs_criar")
	IMG.entrar = Carrega("cs_entrar")
	IMG.sel = Carrega("cs_slot_sel")
	IMG.sil = Carrega("cs_silhueta")
	IMG.card = {}
	for _, k in ipairs({"bk", "dw", "elf", "mg", "dl"}) do IMG.card[k] = Carrega("cs_card_" .. k) end
	IMG.barV, IMG.barC = {}, {}
	for i = 1, 4 do IMG.barV[i] = Carrega("cs_bar" .. i .. "_vazia"); IMG.barC[i] = Carrega("cs_bar" .. i .. "_cheia") end
	IMG.btn = {}
	for _, k in ipairs({"excluir", "voltar"}) do IMG.btn[k] = Carrega("cs_btn_" .. k) end -- MUZANO: Opcoes/Ranking/Eventos removidos
end

function SetCharacterPosition(index)
	if index == 0 then
		CharacterSetPositionX(index, POS_X)
		CharacterSetPositionY(index, POS_Y)
		CharacterSetPositionZ(index, POS_Z)
		CharacterSetAngleZ(index, 85.0)
	else
		CharacterSetPositionX(index, 0.0)
		CharacterSetPositionY(index, 19410.0)
		CharacterSetPositionZ(index, 200.0)
		CharacterSetAngleZ(index, 85.0)
	end
	CharacterSetScale(index, ESCALA)
end

function SetCharacterScale(index)
	CharacterSetScale(index, ESCALA)
end

function CharacterRotate(index)
	CharacterSetAngleZ(index, CharacterGetAngleZ(index) + 1.0)
end

-- ---------------------------------------------------------------- layout (unidades da tela do jogo)
local function Largura() return 640 + WindowGetWidthAdd() end
local function Altura() return 480 + WindowGetHeightAdd() end

local function PainelEsq()
	local w = 220; local h = w * TAM.painel[2] / TAM.painel[1]
	return 14, math.floor((Altura() - h) / 2) - 22, w, h
end
local function K() local _, _, w = PainelEsq(); return w / TAM.painel[1] end
-- slots do painel (medidos na imagem: x 36..281, linhas 123/189/255/321/388, altura 59)
local LINHAS = {123, 189.5, 255, 321.5, 388}
local function SlotRect(i)
	local x, y = PainelEsq(); local k = K()
	return x + 36 * k, y + LINHAS[i + 1] * k, 245 * k, 59 * k
end
local function CriarRect()
	local x, y, w, h = PainelEsq()
	local cw = 196; local ch = cw * TAM.criar[2] / TAM.criar[1]
	return x + (w - cw) / 2, y + h + 4, cw, ch
end
local function PainelDir()
	local w = 214; local h = w * TAM.info[2] / TAM.info[1]
	return Largura() - 14 - w, math.floor((Altura() - h) / 2) - 22, w, h
end
local function EntrarRect()
	local w = 236; local h = w * TAM.entrar[2] / TAM.entrar[1]
	return Largura() / 2 - w / 2 + 3.5, Altura() - h - 8, w, h -- MUZANO: +3.5 = centro do brasao do cenario
end
local BOTOES = {
	{"excluir", "Excluir personagem", "Excluir"},
	{"voltar",  "Voltar para os servidores", "Sair"},
}
local function BotaoRect(i)
	local s, gap = 34, 5
	local total = #BOTOES * s + (#BOTOES - 1) * gap
	return Largura() - 14 - total + (i - 1) * (s + gap), Altura() - s - 22, s, s * TAM.btn[2] / TAM.btn[1]
end

local function In(x, y, w, h)
	local mx, my = MousePosX(), MousePosY()
	return mx >= x and mx <= x + w and my >= y and my <= y + h
end

-- ---------------------------------------------------------------- desenho
local function Img(id, x, y, w, h, a)
	if id == nil or id == -1 then return end
	glColor4f(1.0, 1.0, 1.0, a or 1.0)
	RenderImageAuto(id, x, y, w, h)
	glColor4f(1.0, 1.0, 1.0, 1.0)
end

-- imagem que cresce um pouco quando o mouse esta em cima
local function ImgBotao(id, x, y, w, h, ativo)
	local hot = ativo and In(x, y, w, h)
	if hot then
		local d = 0.04
		Img(id, x - w * d, y - h * d, w * (1 + 2 * d), h * (1 + 2 * d))
	elseif ativo then
		Img(id, x, y, w, h)
	else
		Img(id, x, y, w, h, 0.55)
	end
	return hot
end

local function Barra(x, y, w, h, r, g, b, a)
	EnableAlphaTest()
	glColor4f(r, g, b, a or 1.0)
	DrawBar(x, y, w, h)
	EndDrawBar()
	glColor4f(1.0, 1.0, 1.0, 1.0)
end

local function Texto(x, y, txt, w, align, r, g, b, fonte)
	SetFontType(fonte or 0)
	SetTextBg(0, 0, 0, 0)
	SetTextColor(r, g, b, 255)
	RenderText3(x, y, tostring(txt), w, align)
end

local function Dica(txt)
	local mx, my = MousePosX(), MousePosY()
	local w = string.len(txt) * 5 + 16
	local x = math.min(mx - w / 2, Largura() - w - 4)
	Barra(x - 1, my - 25, w + 2, 16, 0.75, 0.15, 0.10, 1.0)
	Barra(x, my - 24, w, 14, 0.06, 0.02, 0.02, 1.0)
	Texto(x, my - 21, txt, w, 3, 255, 235, 220, 0)
end

-- ---------------------------------------------------------------- update
local SelectedButton = -1
local Giro = {Arrastando = false, X = 0} -- MUZANO: girar o personagem arrastando
local ClickedButton = -1

local function ContarVivos(maxCharacter)
	local n = 0
	for i = 0, maxCharacter - 1 do
		if CharacterGetIsLive(i) == 1 then n = n + 1 end
	end
	return n
end

local function Acoes() return CheckCharacterListActionVisible == nil or CheckCharacterListActionVisible() ~= 0 end

function UpdateProc(maxCharacter)
	if CheckCreateCharacterWindow() ~= 0 then return end

	SelectedButton = -1
	ClickedButton = -1
	local acoes = Acoes()

	if GetSelectedHero() < 0 then
		for i = 0, (maxCharacter - 1) do
			if CharacterGetIsLive(i) == 1 then SetSelectedHero(i); break end
		end
	end

	for i = 0, (maxCharacter - 1) do
		local x, y, w, h = SlotRect(i)
		if In(x, y, w, h) then
			SelectedButton = i
			if CheckRepeatKey(Keys.LButton) == 1 then CharacterRotate(i) end
			if CheckPressedKey(Keys.LButton) == 1 then
				if CharacterGetIsLive(i) == 1 then
					ClickedButton = i
					if MuzanoCharSelAnim ~= nil then MuzanoCharSelAnim(i) else SetCharacterAction(i, 207) end -- MUZANO: animacao por classe
					SetSelectedHero(i)
					SetTargetCharacter(i)
				elseif acoes and MuzanoCharSelCreate ~= nil then
					MuzanoCharSelCreate()
				end
				DisableClickClient()
			end
		end
	end

	-- MUZANO: segurar o botao esquerdo no meio da tela e arrastar para os lados gira o personagem
	do
		local hero = GetSelectedHero()
		local mx, my = MousePosX(), MousePosY()
		local segurando = CheckRepeatKey(Keys.LButton) == 1 or CheckPressedKey(Keys.LButton) == 1
		if Giro.Arrastando then
			if segurando and hero >= 0 then
				if mx ~= Giro.X then CharacterSetAngleZ(hero, CharacterGetAngleZ(hero) + (mx - Giro.X) * 1.5) end
				Giro.X = mx
				DisableClickClient()
			else
				Giro.Arrastando = false
				return -- soltou o boneco: este clique nao vale para os botoes
			end
		elseif CheckPressedKey(Keys.LButton) == 1 and hero >= 0 and SelectedButton < 0 then
			local ex, ey, ew, eh = PainelEsq()
			local dx = PainelDir()
			local _, ty = EntrarRect()
			if mx > ex + ew + 8 and mx < dx - 8 and my > 30 and my < ty - 6 then
				Giro.Arrastando = true
				Giro.X = mx
				DisableClickClient()
			end
		end
	end
	-- MUZANO: mouse em cima do personagem -> manopla "apertando" e o boneco gira sozinho
	do
		local hero = GetSelectedHero()
		if hero >= 0 and not Giro.Arrastando and SelectedButton < 0 then
			-- so quando o mouse encosta no corpo do personagem (picking do jogo), nao na area em volta
			if MuzanoMouseNoHeroi ~= nil and MuzanoMouseNoHeroi() == 1 then
				if MuzanoCursorMao ~= nil then MuzanoCursorMao() end
				CharacterSetAngleZ(hero, CharacterGetAngleZ(hero) + 0.2) -- devagarzinho
			end
		end
	end
	if CheckReleasedKey(Keys.LButton) == 1 then
		local ex, ey, ew, eh = EntrarRect()
		if In(ex, ey, ew, eh) and GetSelectedHero() >= 0 and MuzanoCharSelEnter ~= nil then
			DisableClickClient(); MuzanoCharSelEnter(); return
		end
		if acoes then
			local cx, cy, cw, ch = CriarRect()
			if In(cx, cy, cw, ch) and ContarVivos(maxCharacter) < maxCharacter and MuzanoCharSelCreate ~= nil then
				DisableClickClient(); MuzanoCharSelCreate(); return
			end
			for i, b in ipairs(BOTOES) do
				local bx, by, bw, bh = BotaoRect(i)
				if In(bx, by, bw, bh) then
					DisableClickClient()
					if b[1] == "excluir" and GetSelectedHero() >= 0 and MuzanoCharSelDelete ~= nil then MuzanoCharSelDelete()
					elseif b[1] == "voltar" and MuzanoCharSelBack ~= nil then MuzanoCharSelBack()
					elseif b[1] == "config" and MuzanoCharSelOptions ~= nil then MuzanoCharSelOptions()
					end
					return
				end
			end
		end
	end
end

function GetGuildType(index)
	local GuildStatus = CharacterGetGuildStatus(index)
	local TextIndex = 488
	if GuildStatus == 0 then TextIndex = 1330
	elseif GuildStatus == 32 then TextIndex = 1302
	elseif GuildStatus == 64 then TextIndex = 1301
	elseif GuildStatus == 128 then TextIndex = 1300
	end
	return GetGlobalText(TextIndex)
end

function ChangeCharacterView(index, posX, posY, posZ)
	CharacterSetPositionX(index, posX)
	CharacterSetPositionY(index, posY)
	CharacterSetPositionZ(index, posZ)
	CharacterSetAngleX(index, 00.0)
	CharacterSetAngleY(index, 00.0)
	CharacterSetAngleZ(index, 85.0)
end

-- ---------------------------------------------------------------- render
local function RenderLogo()
	local w = 236; local h = w * TAM.logo[2] / TAM.logo[1]
	Img(IMG.logo, Largura() / 2 - w / 2, 0, w, h)
end

local function RenderLista(maxCharacter)
	local px, py, pw, ph = PainelEsq()
	local k = K()
	Img(IMG.painel, px, py, pw, ph)

	local sel = GetSelectedHero()
	for i = 0, (maxCharacter - 1) do
		local x, y, w, h = SlotRect(i)
		local vivo = CharacterGetIsLive(i) == 1
		local hot = SelectedButton == i
		local escolhido = vivo and (ClickedButton == i or sel == i)
		-- interior do slot (dentro da linha da borda)
		local ix, iy, iw, ih = x + 1.5 * k, y + 1.5 * k, w - 3 * k, h - 3 * k

		if vivo then
			SetCharacterScale(i)
			local c, nomeClasse = ClasseDe(i)
			Img(IMG.card[c.cartao], ix, iy, iw, ih)
			-- MUZANO 1.0.5: personagem do genero alternativo (BK/SM/MG/DL femininos, Elfo masculino): o cliente troca o
			-- retrato pintado do cartao pelo rosto 3D do genero certo (cliente antigo: sem a funcao, cartao de sempre)
			if MuzanoRetratoSlot ~= nil then MuzanoRetratoSlot(i, ix, iy, iw, ih) end
			local tx = ix + iw * 0.33
			Texto(tx, iy + ih / 2 - 15, CharacterGetName(i), iw * 0.47, 1, 255, 240, 225, 1)
			Texto(tx, iy + ih / 2 - 4, nomeClasse, iw * 0.47, 1, 235, 70, 55, 0)
			Texto(tx, iy + ih / 2 + 6, "Lv. " .. math.floor(CharacterGetLevel(i)), iw * 0.47, 1, 255, 205, 90, 0)
		else
			local sh = ih - 6
			Img(IMG.sil, ix + 6, iy + 3, sh * TAM.sil[1] / TAM.sil[2], sh, 0.8)
			local msgs = CHARACTER_LIST_MESSAGES[GetLanguage()] or CHARACTER_LIST_MESSAGES['Por']
			Texto(ix, iy + ih / 2 - 4, msgs[1], iw, 3, hot and 235 or 175, hot and 225 or 160, hot and 215 or 150, 0)
			-- MUZANO: quadradinho com + (clicar no slot vazio cria personagem)
			if Acoes() then
				local q = math.floor(ih * 0.42)
				local qx, qy = ix + iw - q - 8, iy + (ih - q) / 2
				local c1 = hot and 0.95 or 0.62
				Barra(qx, qy, q, q, c1 * 0.75, c1 * 0.72, c1 * 0.70, 0.95)
				Barra(qx + 1, qy + 1, q - 2, q - 2, 0.07, 0.04, 0.04, 1.0)
				local t = math.max(1, math.floor(q / 9))
				Barra(qx + 3, qy + q / 2 - t / 2, q - 6, t, c1, c1 * 0.95, c1 * 0.92, 1.0)
				Barra(qx + q / 2 - t / 2, qy + 3, t, q - 6, c1, c1 * 0.95, c1 * 0.92, 1.0)
			end
		end

		local m = 10 * k
		if escolhido then
			Img(IMG.sel, x - m, y - m, w + 2 * m, h + 2 * m)
		elseif hot then
			Img(IMG.sel, x - m, y - m, w + 2 * m, h + 2 * m, 0.45)
		end
	end

	local cx, cy, cw, ch = CriarRect()
	local podeCriar = Acoes() and ContarVivos(maxCharacter) < maxCharacter
	ImgBotao(IMG.criar, cx, cy, cw, ch, podeCriar)
end

local function RenderInfo()
	local sel = GetSelectedHero()
	if sel == nil or sel < 0 or CharacterGetIsLive(sel) ~= 1 then
		sel = -1
		for i = 0, MAX_CHARACTER_LIST - 1 do if CharacterGetIsLive(i) == 1 then sel = i; break end end
		if sel < 0 then return end
	end
	local c, nomeClasse = ClasseDe(sel)
	local x, y, w, h = PainelDir()
	local k = w / TAM.info[1]
	Img(IMG.info, x, y, w, h)

	local cx, cw = x + 30 * k, (322 - 60) * k     -- area de dentro do painel
	local ty = y + 140 * k
	Texto(cx, ty, nomeClasse, cw, 3, 255, 225, 205, 1)
	Texto(cx, ty + 13, CharacterGetName(sel) .. "  -  Lv. " .. math.floor(CharacterGetLevel(sel)), cw, 3, 255, 200, 90, 0)
	Barra(cx + 14, ty + 26, cw - 28, 1, 0.85, 0.12, 0.08, 0.9)
	for n, linha in ipairs(c.desc) do
		Texto(cx, ty + 31 + (n - 1) * 11, linha, cw, 3, 225, 215, 205, 0)
	end
	Barra(cx + 14, ty + 67, cw - 28, 1, 0.85, 0.12, 0.08, 0.9)

	local bw = cw + 6
	for n = 1, 4 do
		local bh = bw * TAM.bar[n][2] / TAM.bar[n][1]
		local bx, by = cx - 3, ty + 72 + (n - 1) * (bh + 2)
		local s = bw / TAM.bar[n][1]
		Img(IMG.barV[n], bx, by, bw, bh)
		local v = c.barras[n] or 0
		if v > 0 then Img(IMG.barC[n], bx + 74 * s, by, v * 274 * s, bh) end
		Texto(bx + 80 * s, by + bh / 2 - 4, BARRAS[n], 120, 1, 255, 245, 235, 0)
	end
end

local function RenderBotoes()
	local sel = GetSelectedHero()
	local pode = sel ~= nil and sel >= 0
	local ex, ey, ew, eh = EntrarRect()
	ImgBotao(IMG.entrar, ex, ey, ew, eh, pode)

	if Acoes() then
		local dica = nil
		for i, b in ipairs(BOTOES) do
			local bx, by, bw, bh = BotaoRect(i)
			local ativo = (b[1] ~= "excluir") or pode
			if ImgBotao(IMG.btn[b[1]], bx, by, bw, bh, ativo) then dica = b[2] end
			-- MUZANO: nome embaixo de cada botao redondo
			Texto(bx - 6, by + bh + 2, b[3], bw + 12, 3, ativo and 230 or 140, ativo and 215 or 125, ativo and 205 or 120, 0)
		end
		if dica ~= nil then Dica(dica) end
	end
end

function RenderProc(maxCharacter)
	if CheckCreateCharacterWindow() ~= 0 then return end

	EnableAlphaTest()
	glColor3f(1.0, 1.0, 1.0)
	SetBlend(1)

	RenderLogo()
	RenderLista(maxCharacter)
	RenderInfo()
	RenderBotoes()

	EndDrawBar()
	glColor4f(1.0, 1.0, 1.0, 1.0)

	if ClickedButton >= 0 and CharacterGetIsLive(ClickedButton) == 1 then
		SetSelectedHero(ClickedButton)
		SetTargetCharacter(ClickedButton)
		for i = 0, (MAX_CHARACTER_LIST - 1) do
			if i ~= GetSelectedHero() then
				ChangeCharacterView(i, 0.0, 19410.0, 200.0)
			else
				ChangeCharacterView(i, POS_X, POS_Y, POS_Z)
			end
		end
	end

	SetFontType(0)
	DisableAlphaBlend()
end

SetMaxCharacter(MAX_CHARACTER_LIST)
SetPetSize(MOUNT_ADD_SIZE, FLYING_ADD_SIZE, FLYING_ADD_HEIGHT)
