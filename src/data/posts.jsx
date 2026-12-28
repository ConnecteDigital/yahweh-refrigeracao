import { fotos } from './fotos';

export const posts = [
  {
    id: 1,
    title: "5 Dicas Essenciais para Manter sua Geladeira Funcionando Perfeitamente",
    excerpt: "Descubra como prolongar a vida útil da sua geladeira e evitar problemas comuns com essas dicas simples de manutenção preventiva.",
    date: "15 de Janeiro, 2024",
    isoDate: "2024-01-15",
    readTime: "5 min de leitura",
    category: "Manutenção",
    foto: fotos.diagnosticoGeladeira,
    slug: "dicas-manutencao-geladeira",
    content: (
      <div>
        <p>Manter sua geladeira funcionando perfeitamente é essencial para preservar seus alimentos e economizar energia. Aqui estão 5 dicas fundamentais:</p>

        <h3>1. Limpeza Regular do Condensador</h3>
        <p>O condensador (serpentina na parte traseira) deve ser limpo a cada 6 meses. Acúmulo de poeira reduz a eficiência e aumenta o consumo de energia.</p>

        <h3>2. Verifique as Borrachas de Vedação</h3>
        <p>Borrachas ressecadas ou danificadas permitem entrada de ar quente, forçando o motor a trabalhar mais. Teste fechando uma folha de papel na porta - se sair facilmente, é hora de trocar.</p>

        <h3>3. Mantenha a Temperatura Ideal</h3>
        <p>A temperatura ideal do refrigerador é entre 2°C e 4°C, e do freezer entre -15°C e -18°C. Temperaturas muito baixas desperdiçam energia.</p>

        <h3>4. Não Sobrecarregue</h3>
        <p>Deixe espaço para circulação do ar frio. Uma geladeira muito cheia impede a circulação adequada e força o motor.</p>

        <h3>5. Degelo Regular</h3>
        <p>Se sua geladeira não é frost-free, faça o degelo quando a camada de gelo atingir 5mm de espessura.</p>
      </div>
    )
  }

];

export const getPost = (slug) => posts.find((post) => post.slug === slug);
