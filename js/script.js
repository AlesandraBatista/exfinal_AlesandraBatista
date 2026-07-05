// ========================================================
// 1. seleção de elementos do DOM (Document Object Model)
// ========================================================
const btnTema = document.getElementById('btn-tema');
const btnCores = document.getElementById('btn-cores');
const btnReset = document.getElementById('btn-reset');
const btnFotos = document.getElementById('btn-fotos');
const btnHobby = document.getElementById('btn-hobby');

const imgPrincipal = document.getElementById('img-principal');
const listaHobbies = document.getElementById('lista-hobbies');
const contadorElemento = document.getElementById('contador');

const formPerfil = document.getElementById('form-perfil');
const inputNome = document.getElementById('input-nome');
const inputFrase = document.getElementById('input-frase');
const inputCor = document.getElementById('input-cor');
const inputFoto = document.getElementById('input-foto');

const displayNome = document.getElementById('display-nome');
const displayFrase = document.getElementById('display-frase');

// ========================================================
// 2. estado inicial e galeria de imagens
// ========================================================
const listaFotos = [
    "./image/img05.png",
    "./image/img02.png",
    "./image/img03.png"
];
let fotoAtualIndex = 0;

if (imgPrincipal) {
    imgPrincipal.src = listaFotos[0];
}

// guarda o estado inicial da página para o botão de reset conseguir voltar atrás
const estadoInicial = {
    background: "#7da5fa",
    nome: displayNome ? displayNome.textContent : "Super Mario",
    frase: displayFrase ? displayFrase.textContent : 'Corro mais rápido do que os erros que eu crio no código! 🏃💨',
    imagemSrc: listaFotos[0]
};

// ========================================================
// 3. desafio extra: contador de atualizações com localstorage
// "contador de atualizações do perfil, usando o localstorage.
// deverá mostrar na página quantas vezes foi actualizado."
// ========================================================
let atualizacoes = localStorage.getItem('contadorPerfil') ? parseInt(localStorage.getItem('contadorPerfil')) : 0;

// atualiza o número que aparece no ecrã com o valor guardado no localstorage
function atualizarTelaContador() {
    if (contadorElemento) {
        contadorElemento.textContent = String(atualizacoes).padStart(4, '0');
    }
}
atualizarTelaContador();

// ========================================================
// 4. eventos obrigatórios do enunciado
// ========================================================

// a. "botão para alternar entre tema claro e escuro funcional."
if (btnTema) {
    btnTema.addEventListener('click', () => {
        // classList troca a classe dark-mode, o css trata da cor
        document.body.classList.toggle('dark-mode');
    });
}

// b. "botão para trocar a imagem principal dinamicamente
// (para uma outra por defeito) funcional"
if (btnFotos) {
    btnFotos.addEventListener('click', () => {
        // percorre a lista de fotos e volta ao início quando chega ao fim
        fotoAtualIndex = (fotoAtualIndex + 1) % listaFotos.length;
        if (imgPrincipal) {
            imgPrincipal.src = listaFotos[fotoAtualIndex];
        }
    });
}

// c. "botão para adicionar um novo hobby à lista (abre um prompt,
// pergunta o hobby e adiciona à lista) funcional"
if (btnHobby) {
    btnHobby.addEventListener('click', () => {
        const respostaHobby = prompt("Qual hobby você deseja adicionar?");
        if (respostaHobby && respostaHobby.trim() !== "") {
            const novoItem = document.createElement('li');
            novoItem.textContent = respostaHobby.trim();
            listaHobbies.appendChild(novoItem);
        }
    });
}

// d. "formulário que atualiza nome, descrição, imagem e altera o
// background para cor escolhida sem recarregar a página"
// + "uso obrigatório de event.preventDefault() no formulário."
if (formPerfil) {
    formPerfil.addEventListener('submit', (event) => {
        // preventDefault impede que a página recarregue ao submeter
        event.preventDefault();

        if (inputNome && inputNome.value.trim() !== "") {
            displayNome.textContent = inputNome.value.trim();
        }

        if (inputFrase && inputFrase.value.trim() !== "") {
            displayFrase.textContent = inputFrase.value.trim();
        }

        if (inputCor && inputCor.value) {
            document.body.style.backgroundColor = inputCor.value;
        }

        // filereader lê a imagem escolhida e transforma em base64 para
        // conseguir mostrar sem precisar de guardar o ficheiro num servidor
        if (inputFoto && inputFoto.files && inputFoto.files[0]) {
            const leitorFicheiro = new FileReader();
            leitorFicheiro.onload = function (e) {
                if (imgPrincipal) imgPrincipal.src = e.target.result;
            };
            leitorFicheiro.readAsDataURL(inputFoto.files[0]);
        }

        // conta mais uma atualização e guarda no localstorage
        atualizacoes++;
        localStorage.setItem('contadorPerfil', atualizacoes);
        atualizarTelaContador();

        formPerfil.reset();
    });
}

// e. "gerador de cores aleatórias no background"
function obterCorAleatoria() {
    const caracteres = '0123456789ABCDEF';
    let corHex = '#';
    for (let i = 0; i < 6; i++) {
        corHex += caracteres[Math.floor(Math.random() * 16)];
    }
    return corHex;
}

if (btnCores) {
    btnCores.addEventListener('click', () => {
        // document.body.style.backgroundColor = obterCorAleatoria();
        document.getElementsByClassName('central coluna')[0].style.backgroundColor = obterCorAleatoria();
    });
}

// f. "ao clicar na tecla e, é lançado um alert a perguntar
// 'tem a certeza que acabou o exercício?'"
window.addEventListener('keydown', (event) => {
    // event.repeat evita que o alert dispare várias vezes se
    // mantiveres a tecla premida sem soltar
    const aEscreverNumCampo = event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA';

    // se estiver a escrever num campo do formulário, ignora o alerta
    // para não interromper quem está a escrever uma palavra com a letra e
    if (event.key.toLowerCase() === 'e' && !event.repeat && !aEscreverNumCampo) {
        alert('tem a certeza que acabou o exercício?');
    }
});

// g. desafio extra: "botão de reset para voltar ao estado inicial
// (sem recarregar a página)."
if (btnReset) {
    btnReset.addEventListener('click', () => {
        document.body.style.backgroundColor = estadoInicial.background;
        document.body.classList.remove('dark-mode');
        document.getElementsByClassName('central coluna')[0].style.backgroundColor = '';

        if (displayNome) displayNome.textContent = estadoInicial.nome;
        if (displayFrase) displayFrase.textContent = estadoInicial.frase;

        fotoAtualIndex = 0;
        if (imgPrincipal) imgPrincipal.src = estadoInicial.imagemSrc;

        if (listaHobbies) {
            listaHobbies.innerHTML = '<li>Jogar Videojogos</li>';
        }

        atualizacoes = 0;
        localStorage.setItem('contadorPerfil', 0);
        atualizarTelaContador();

        if (formPerfil) {
            formPerfil.reset();
        }
    });
}

// ========================================================
// 5. extensão criada por mim: modal com história interativa
// (isto não está no enunciado, é um extra pessoal meu)
// ========================================================

// cria o botão "modo turbo" e coloca-o na barra lateral
const btnSurpresa = document.createElement('button');
btnSurpresa.id = 'btn-surpresa';
btnSurpresa.className = 'btn-acao btn-laranja';
btnSurpresa.textContent = 'Modo Turbo!';
btnSurpresa.style.marginTop = '15px';

const blocoInterativo = document.querySelector('.bloco-interativo');
if (blocoInterativo) {
    blocoInterativo.appendChild(btnSurpresa);
}

// cria o fundo escuro do modal (a caixa que cobre a página toda)
const modalGif = document.createElement('div');
modalGif.style.position = 'fixed';
modalGif.style.top = '0';
modalGif.style.left = '0';
modalGif.style.width = '100vw';
modalGif.style.height = '100vh';
modalGif.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
modalGif.style.display = 'none';
modalGif.style.justifyContent = 'center';
modalGif.style.alignItems = 'center';
modalGif.style.zIndex = '10000';

// cria a janela central onde aparece a imagem e o texto da história
const janelaCentral = document.createElement('div');
janelaCentral.style.backgroundColor = '#111';
janelaCentral.style.border = '6px solid #ffcc00';
janelaCentral.style.borderRadius = '16px';
janelaCentral.style.padding = '30px';
janelaCentral.style.width = '85%';
janelaCentral.style.maxWidth = '650px';
janelaCentral.style.display = 'flex';
janelaCentral.style.flexDirection = 'column';
janelaCentral.style.alignItems = 'center';
janelaCentral.style.boxShadow = '0 0 30px #ffcc00';

// imagem que muda a cada etapa da história
const imagemEtapa = document.createElement('img');
imagemEtapa.style.width = '100%';
imagemEtapa.style.maxWidth = '500px';
imagemEtapa.style.borderRadius = '8px';
imagemEtapa.style.border = '3px solid #fff';

// texto que explica cada etapa da história
const textoModal = document.createElement('p');
textoModal.style.fontFamily = "'Press Start 2P', monospace";
textoModal.style.fontSize = '12px';
textoModal.style.color = '#fff';
textoModal.style.marginTop = '20px';
textoModal.style.textAlign = 'center';
textoModal.style.lineHeight = '1.6';
textoModal.style.minHeight = '40px';

// zona com os dois botões do modal (avançar e sair)
const areaBotoes = document.createElement('div');
areaBotoes.style.display = 'flex';
areaBotoes.style.gap = '15px';
areaBotoes.style.marginTop = '20px';

const btnAvancar = document.createElement('button');
btnAvancar.className = 'btn-retro btn-mario';
btnAvancar.style.padding = '10px 25px';

const btnFecharModal = document.createElement('button');
btnFecharModal.textContent = 'SAIR';
btnFecharModal.style.padding = '10px 25px';
btnFecharModal.style.backgroundColor = '#555';
btnFecharModal.style.color = '#fff';
btnFecharModal.style.border = 'none';
btnFecharModal.style.borderRadius = '4px';
btnFecharModal.style.cursor = 'pointer';
btnFecharModal.style.fontFamily = "'Press Start 2P', monospace";
btnFecharModal.style.fontSize = '10px';

// junta tudo dentro do modal e o modal dentro da página
areaBotoes.appendChild(btnAvancar);
areaBotoes.appendChild(btnFecharModal);
janelaCentral.appendChild(imagemEtapa);
janelaCentral.appendChild(textoModal);
janelaCentral.appendChild(areaBotoes);
modalGif.appendChild(janelaCentral);
document.body.appendChild(modalGif);

// guarda em que etapa da história estamos (1 a 4)
let etapaAtual = 1;

// muda a imagem e o texto conforme a etapa atual
function atualizarJogo() {
    if (etapaAtual === 1) {
        imagemEtapa.src = 'image/mario1.png';
        textoModal.textContent = 'O SUPER MARIO ESTÁ QUASE A CHEGAR À META!';
        btnAvancar.textContent = 'Clicar para o Super Mário CORRER mais! 🏃‍♂️';
    } else if (etapaAtual === 2) {
        imagemEtapa.src = 'image/mario2.png';
        textoModal.textContent = 'MAMMA MIA! ELE CORTOU A FITA EM PRIMEIRO LUGAR!';
        btnAvancar.textContent = 'Clique e CELEBRE com ele! 🎉';
    } else if (etapaAtual === 3) {
        imagemEtapa.src = 'image/mario3.png';
        textoModal.textContent = 'MARIO É O VENCEDOR DA MARATONA DOS COGUMELOS!';
        btnAvancar.textContent = 'Mas cuidado com a casca de banana SUPER MARIO, se não... 💥';
    } else if (etapaAtual === 4) {
        imagemEtapa.src = 'image/mario4.png';
        textoModal.textContent = 'Caiuuuu, mas não importa o Super Mario GANHOU!';
        btnAvancar.textContent = 'RECOMEÇAR 🔄';
    }
}

// clicar em avançar passa para a etapa seguinte, e recomeça depois da 4
btnAvancar.addEventListener('click', () => {
    if (etapaAtual < 4) {
        etapaAtual++;
    } else {
        etapaAtual = 1;
    }
    atualizarJogo();
});

// clicar no botão modo turbo reinicia a história e mostra o modal
btnSurpresa.addEventListener('click', () => {
    etapaAtual = 1;
    atualizarJogo();
    modalGif.style.display = 'flex';
});

// clicar em sair fecha o modal
btnFecharModal.addEventListener('click', () => {
    modalGif.style.display = 'none';
});

// clicar fora da janela central (no fundo escuro) também fecha o modal
modalGif.addEventListener('click', (e) => {
    if (e.target === modalGif) {
        modalGif.style.display = 'none';
    }
});