// ==================== FUNÇÕES DE NAVEGAÇÃO ====================
function switchTab(tabId) {
    // Remove active de todas as abas
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active')
    })
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active')
    })
    
    // Adiciona active na aba selecionada
    document.getElementById(tabId).classList.add('active')
    
    // Encontra e ativa o botão correspondente
    const buttons = document.querySelectorAll('.tab-btn')
    const tabMap = {
        'tab1': 0,
        'tab2': 1,
        'tab3': 2,
        'tab4': 3
    }
    if (buttons[tabMap[tabId]]) {
        buttons[tabMap[tabId]].classList.add('active')
    }
}

function switchSubTab(subtabId) {
    // Remove active de todas as sub-abas
    document.querySelectorAll('.subtab-content').forEach(subtab => {
        subtab.classList.remove('active')
    })
    document.querySelectorAll('.sub-tab-btn').forEach(btn => {
        btn.classList.remove('active')
    })
    
    // Adiciona active na sub-aba selecionada
    document.getElementById(subtabId).classList.add('active')
    
    // Ativa o botão correspondente
    const buttons = document.querySelectorAll('.sub-tab-btn')
    const subtabMap = {
        'simples': 0,
        'composta': 1
    }
    if (buttons[subtabMap[subtabId]]) {
        buttons[subtabMap[subtabId]].classList.add('active')
    }
}

// ==================== RAZÃO ====================
function Razao() {
    let a = document.getElementById("r1").value
    let b = document.getElementById("r2").value

    if (a === "" || b === "") {
        document.getElementById("resRazao").innerHTML = `<i class="fas fa-exclamation-triangle"></i> Preencha todos os valores`
        return
    }

    a = Number(a)
    b = Number(b)

    if (b == 0) {
        document.getElementById("resRazao").innerHTML = `<i class="fas fa-ban"></i> Não é possível dividir por zero`
        return
    }

    function mdc(x, y) {
        while (y != 0) {
            let resto = x % y
            x = y
            y = resto
        }
        return x
    }

    let divisor = mdc(a, b)
    let aS = a / divisor
    let bS = b / divisor
    let decimal = a / b

    document.getElementById("resRazao").innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><strong>📊 Razão simplificada:</strong> ${aS} : ${bS}</div>
            <div><strong>🔢 Forma decimal:</strong> ${decimal.toFixed(6)}</div>
            <div><strong>📈 Porcentagem:</strong> ${(decimal * 100).toFixed(2)}%</div>
            <div style="background: rgba(249,115,22,0.1); padding: 10px; border-radius: 12px; margin-top: 5px;">
                📐 ${a} : ${b} = ${aS} : ${bS}
            </div>
        </div>
    `
}

// ==================== REGRA DE 3 SIMPLES ====================
function Regra3Simples() {
    let a = document.getElementById("a1").value
    let b = document.getElementById("b1").value
    let c = document.getElementById("c1").value
    let tipo = document.querySelector('input[name="tipoRegra"]:checked').value

    if (a === "" || b === "" || c === "") {
        document.getElementById("resRegraSimples").innerHTML = `<i class="fas fa-exclamation-triangle"></i> Preencha todos os valores`
        return
    }

    a = Number(a)
    b = Number(b)
    c = Number(c)

    let x

    if (tipo === "direta") {
        x = (b * c) / a
        document.getElementById("resRegraSimples").innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 8px;">
                <div><strong>🎯 X = ${x.toFixed(4)}</strong></div>
                <div style="font-size: 13px; opacity: 0.9;">📐 ${a} → ${b}<br>📐 ${c} → X</div>
                <div style="background: rgba(249,115,22,0.1); padding: 8px; border-radius: 10px;">
                    ✨ X = (${b} × ${c}) ÷ ${a} = ${x.toFixed(4)}
                </div>
            </div>
        `
    } else {
        x = (a * b) / c
        document.getElementById("resRegraSimples").innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 8px;">
                <div><strong>🎯 X = ${x.toFixed(4)}</strong></div>
                <div style="font-size: 13px; opacity: 0.9;">📐 ${a} → ${b} (inversa)<br>📐 ${c} → X</div>
                <div style="background: rgba(249,115,22,0.1); padding: 8px; border-radius: 10px;">
                    ✨ X = (${a} × ${b}) ÷ ${c} = ${x.toFixed(4)}
                </div>
            </div>
        `
    }
}

// ==================== REGRA DE 3 COMPOSTA ====================
function addMagnitude() {
    const container = document.getElementById("magnitudes-container")
    const count = container.children.length + 1
    const newCard = document.createElement("div")
    newCard.className = "magnitude-card"
    newCard.innerHTML = `
        <div class="mag-header">
            <i class="fas fa-cube"></i>
            <span>Grandeza ${count}</span>
            <button onclick="removeMagnitude(this)" class="btn-icon"><i class="fas fa-trash"></i></button>
        </div>
        <div class="mag-inputs">
            <input type="number" placeholder="Valor 1" class="input mag-val1">
            <input type="number" placeholder="Valor 2" class="input mag-val2">
            <select class="relation-type">
                <option value="direta">Direta</option>
                <option value="inversa">Inversa</option>
            </select>
        </div>
    `
    container.appendChild(newCard)
}

function removeMagnitude(btn) {
    const container = document.getElementById("magnitudes-container")
    if (container.children.length > 1) {
        btn.closest('.magnitude-card').remove()
        // Renumerar as grandezas
        document.querySelectorAll('.magnitude-card').forEach((card, idx) => {
            card.querySelector('.mag-header span').textContent = `Grandeza ${idx + 1}`
        })
    } else {
        document.getElementById("resRegraComposta").innerHTML = `<i class="fas fa-exclamation-triangle"></i> É necessário pelo menos uma grandeza`
    }
}

function Regra3Composta() {
    const rows = document.querySelectorAll("#magnitudes-container .magnitude-card")
    const unknownPos = document.querySelector('input[name="unknownPos"]:checked').value

    if (rows.length === 0) {
        document.getElementById("resRegraComposta").innerHTML = `<i class="fas fa-exclamation-triangle"></i> Adicione pelo menos uma grandeza`
        return
    }

    let product = 1
    let knownValue = null
    let missingFirst = false

    for (let i = 0; i < rows.length; i++) {
        const row = rows[i]
        const val1 = Number(row.querySelector(".mag-val1").value)
        const val2 = Number(row.querySelector(".mag-val2").value)
        const relation = row.querySelector(".relation-type").value

        if (isNaN(val1) || isNaN(val2)) {
            document.getElementById("resRegraComposta").innerHTML = `<i class="fas fa-exclamation-triangle"></i> Preencha todos os valores das grandezas`
            return
        }

        if (i === 0) {
            if (unknownPos === "1") {
                knownValue = val2
                missingFirst = true
                continue
            } else {
                knownValue = val1
                continue
            }
        }

        if (relation === "direta") {
            product *= (val2 / val1)
        } else {
            product *= (val1 / val2)
        }
    }

    let x
    if (missingFirst) {
        x = knownValue / product
    } else {
        x = knownValue * product
    }

    document.getElementById("resRegraComposta").innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><strong>🎯 Valor de X = ${x.toFixed(4)}</strong></div>
            <div style="background: rgba(249,115,22,0.1); padding: 10px; border-radius: 12px;">
                ✅ Cálculo realizado com sucesso!
            </div>
        </div>
    `
}

// ==================== PORCENTAGEM ====================
function Porcentagem() {
    let p = document.getElementById("p").value
    let n = document.getElementById("n").value

    if (p === "" || n === "") {
        document.getElementById("resPorcentagem").innerHTML = `<i class="fas fa-exclamation-triangle"></i> Preencha todos os valores`
        return
    }

    p = Number(p)
    n = Number(n)

    let resultado = (p / 100) * n

    document.getElementById("resPorcentagem").innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 28px; font-weight: bold; color: #ea580c;">${resultado.toFixed(2)}</div>
            <div style="font-size: 14px; margin-top: 8px;">${p}% de ${n} = ${resultado.toFixed(2)}</div>
            <div style="background: rgba(249,115,22,0.1); padding: 10px; border-radius: 12px; margin-top: 10px;">
                📐 ${p} ÷ 100 × ${n} = ${resultado.toFixed(2)}
            </div>
        </div>
    `
}

// ==================== AUMENTO ====================
function Aumento() {
    let valor = document.getElementById("valorOperacao").value
    let perc = document.getElementById("percOperacao").value

    if (valor === "" || perc === "") {
        document.getElementById("resOperacao").innerHTML = `<i class="fas fa-exclamation-triangle"></i> Preencha todos os valores`
        return
    }

    valor = Number(valor)
    perc = Number(perc)

    let aumento = (valor * perc / 100)
    let resultado = valor + aumento

    document.getElementById("resOperacao").innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><strong>📈 Novo valor:</strong> <span style="font-size: 20px; color: #ea580c;">R$ ${resultado.toFixed(2)}</span></div>
            <div><strong>💰 Aumento:</strong> R$ ${aumento.toFixed(2)} (${perc}%)</div>
            <div style="background: rgba(249,115,22,0.1); padding: 8px; border-radius: 10px;">
                ✨ ${valor} + (${valor} × ${perc}%) = ${resultado.toFixed(2)}
            </div>
        </div>
    `
}

// ==================== DESCONTO ====================
function Desconto() {
    let valor = document.getElementById("valorOperacao").value
    let perc = document.getElementById("percOperacao").value

    if (valor === "" || perc === "") {
        document.getElementById("resOperacao").innerHTML = `<i class="fas fa-exclamation-triangle"></i> Preencha todos os valores`
        return
    }

    valor = Number(valor)
    perc = Number(perc)

    let desconto = (valor * perc / 100)
    let resultado = valor - desconto

    document.getElementById("resOperacao").innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><strong>📉 Valor com desconto:</strong> <span style="font-size: 20px; color: #ea580c;">R$ ${resultado.toFixed(2)}</span></div>
            <div><strong>🎯 Desconto:</strong> R$ ${desconto.toFixed(2)} (${perc}%)</div>
            <div style="background: rgba(249,115,22,0.1); padding: 8px; border-radius: 10px;">
                ✨ ${valor} - (${valor} × ${perc}%) = ${resultado.toFixed(2)}
            </div>
        </div>
    `
}