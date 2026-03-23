function buscarUsuario() {
    const input = document.getElementById('inputUser');
    const username = input.value.trim().toLowerCase();
    const resultArea = document.getElementById('result');
  
    if (username.length < 3) {
        resultArea.innerHTML = `<p style="color: #ffb703; text-align: center;">⚠️ Digite pelo menos 3 caracteres.</p>`;
        return;
    }

    resultArea.innerHTML = `<p class="placeholder-text">Consultando banco interno...</p>`;

    if (window.meuBancoDeDados && window.meuBancoDeDados[username]) {
        console.log("✅ Usuário encontrado no banco local!");
        const dados = window.meuBancoDeDados[username];
        
        setTimeout(() => {
            exibirDados({
                ...dados,
                html_url: "#"
            });
        }, 300);

    } else {
      
        resultArea.innerHTML = `
            <div style="color: #ff4a4a; text-align: center; border: 1px solid #ff4a4a; padding: 15px; border-radius: 8px; margin-top: 10px;">
                <p>❌ Usuário <strong>"${username}"</strong> não cadastrado.</p>
                <small style="color: var(--text-principal)">Tente os nomes cadastrados no seu Banco.js</small>
            </div>
        `;
    }
}

window.buscarUsuario = buscarUsuario;

// --- LÓGICA DE ALTERAR TEMA ---
const btnTema = document.getElementById('theme-slider');

if (btnTema) {
    btnTema.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            btnTema.innerText = "Tema Escuro";
        } else {
            btnTema.innerText = "Tema Claro";
        }
    });
}

function exibirDados(dados) {
    const resultArea = document.getElementById('result');
    resultArea.innerHTML = `
        <div class="profile-card">
            <img src="${dados.avatar_url}" class="avatar">
            <h2>${dados.name}</h2>
            <p class="bio-text">${dados.bio}</p>
            
            <div class="stats">
                <div class="stat-item">
                    <strong>${dados.followers}</strong>
                    <span>Seguidores</span>
                </div>
                <div class="stat-item">
                    <strong>${dados.public_repos}</strong>
                    <span>Repositórios</span>
                </div>
            </div>
            
            <a href="${dados.html_url}" class="repo-link">Ver Detalhes</a>
        </div>
    `;
}
