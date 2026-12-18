function elemento(tag, classe, texto) {
  const el = document.createElement(tag);
  el.className = classe;
  if (texto !== undefined) el.textContent = String(texto);
  return el;
}

function fotoLocal(valor) {
  return typeof valor === 'string' && valor.length <= 1000000 &&
    /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(valor);
}

function exibirProduto(container, produto, preco, id) {
  const admin = id !== undefined;
  const prefixo = admin ? 'item-' : 'produto-';
  if (!admin && produto.novo === true) container.append(elemento('span','produto-fita','novidade'));
  const foto = elemento('img',admin ? '' : 'produto-imagem');
  foto.alt = String(produto.nome || '');
  foto.loading = 'lazy';
  if (fotoLocal(produto.imagem)) foto.src = produto.imagem;
  const info = elemento('div',prefixo+'info');
  info.append(elemento('div',prefixo+'nome',foto.alt),elemento('span',prefixo+'preco',preco));
  container.append(foto,info);
  if (admin) {
    const actions = elemento('div','item-acoes');
    for (const [nome,icone] of [['Editar','✏️'],['Excluir','🗑️']]) {
      const b = elemento('button','btn-icone'+(nome==='Excluir'?' excluir':''),icone);
      b.title = nome;
      b.dataset.acao = nome.toLowerCase();
      b.dataset.id = id;
      actions.append(b);
    }
    container.append(actions);
  }
}
