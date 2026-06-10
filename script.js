
//  Cadastro de Funcionários — script.js
//  Usa LocalStorage para persistir os dados entre sessões.
// ---- Chave usada para gravar/ler no LocalStorage ----
const CHAVE_LS = 'funcionarios';

// ---- Carrega o array salvo ou inicia vazio ----
function carregarFuncionarios() {
  const dados = localStorage.getItem(CHAVE_LS);
  return dados ? JSON.parse(dados) : [];
}

// ---- Salva o array no LocalStorage ----
function salvarFuncionarios(lista) {
  localStorage.setItem(CHAVE_LS, JSON.stringify(lista));
}

// ---- Gera próximo ID (maior ID existente + 1) ----
function gerarId(lista) {
  if (lista.length === 0) return 1;
  const maiorId = Math.max(...lista.map(f => f.id));
  return maiorId + 1;
}

// ---- Lê os valores do formulário ----
function lerFormulario() {
  return {
    nome:         document.getElementById('nome').value.trim(),
    email:        document.getElementById('email').value.trim(),
    cargo:        document.getElementById('cargo').value.trim(),
    departamento: document.getElementById('departamento').value.trim(),
    senha:        document.getElementById('senha').value,
  };
}

// ---- Limpa todos os campos do formulário ----
function limparFormulario() {
  ['nome', 'email', 'cargo', 'departamento', 'senha'].forEach(id => {
    document.getElementById(id).value = '';
  });
}

// ---- Exibe mensagem de feedback ao usuário ----
function exibirFeedback(texto, tipo) {
  const el = document.getElementById('mensagem-feedback');
  el.textContent = texto;
  el.className = 'feedback ' + tipo;

  // Apaga a mensagem após 3 segundos
  setTimeout(() => {
    el.textContent = '';
    el.className = 'feedback';
  }, 3000);
}

// ---- Valida os dados antes de cadastrar ----
function validarDados(dados) {
  if (!dados.nome)         return 'Por favor, informe o nome.';
  if (!dados.email)        return 'Por favor, informe o e-mail.';
  if (!dados.cargo)        return 'Por favor, informe o cargo.';
  if (!dados.departamento) return 'Por favor, informe o departamento.';
  if (!dados.senha || dados.senha.length < 6)
    return 'A senha deve ter ao menos 6 caracteres.';

  // Verifica formato básico de e-mail
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(dados.email)) return 'Informe um e-mail válido.';

  return null; // sem erros
}

// ---- Cria o elemento HTML de um card ----
function criarCard(funcionario) {
  const inicial = funcionario.nome.charAt(0).toUpperCase();

  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <span class="card-id">#${funcionario.id}</span>
    <div class="card-avatar">${inicial}</div>
    <h3>${funcionario.nome}</h3>
    <p class="card-email">${funcionario.email}</p>
    <div class="card-tags">
      <span class="tag tag-cargo">${funcionario.cargo}</span>
      <span class="tag tag-depto">${funcionario.departamento}</span>
    </div>
  `;
  return card;
}

// ---- Atualiza o contador de funcionários ----
function atualizarContador(quantidade) {
  const el = document.getElementById('contador');
  el.textContent = quantidade === 1
    ? '1 funcionário'
    : `${quantidade} funcionários`;
}

// ---- Renderiza todos os cards na tela ----
function renderizarLista() {
  const lista = carregarFuncionarios();
  const container = document.getElementById('lista-funcionarios');
  const msgVazia  = document.getElementById('mensagem-vazia');

  // Limpa a lista antes de re-renderizar
  container.innerHTML = '';

  if (lista.length === 0) {
    msgVazia.style.display = 'block';
  } else {
    msgVazia.style.display = 'none';
    lista.forEach(funcionario => {
      const card = criarCard(funcionario);
      container.appendChild(card);
    });
  }

  atualizarContador(lista.length);
}

// ---- Cadastra um novo funcionário ----
function cadastrarFuncionario() {
  const dados = lerFormulario();

  // Validação
  const erro = validarDados(dados);
  if (erro) {
    exibirFeedback(erro, 'erro');
    return;
  }

  // Monta objeto do funcionário
  const lista = carregarFuncionarios();
  const novoFuncionario = {
    id:           gerarId(lista),
    nome:         dados.nome,
    email:        dados.email,
    cargo:        dados.cargo,
    departamento: dados.departamento,
    senha:        dados.senha,
  };

  // Adiciona ao array e salva
  lista.push(novoFuncionario);
  salvarFuncionarios(lista);

  // Atualiza a tela
  renderizarLista();
  limparFormulario();
  exibirFeedback(`✅ ${novoFuncionario.nome} cadastrado com sucesso!`, 'sucesso');
}

// ============================================================
//  Inicialização — executa assim que a página carrega
// ============================================================
renderizarLista();
