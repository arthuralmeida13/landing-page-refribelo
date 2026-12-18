# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\css\style.css

        :root {
            --cor-primaria: #0284c7;      /* Azul Climatização */
            --cor-primaria-escura: #0369a1;
            --cor-secundaria: #0f172a;    /* Azul Marinho Profundo */
            --cor-destaque: #38bdf8;      /* Azul Gelo */
            --cor-fundo: #f8fafc;
            --cor-branco: #ffffff;
            --cor-texto: #334155;
            --cor-texto-suave: #64748b;
            --sombra-suave: 0 4px 20px rgba(0, 0, 0, 0.06);
            --raio-borda: 12px;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        html {
            scroll-behavior: smooth;
            font-family: 'Inter', sans-serif;
            color: var(--cor-texto);
            background-color: var(--cor-fundo);
        }

        /* --- BARRA SUPERIOR (NAVBAR) --- */
        header {
            background-color: var(--cor-branco);
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        .navbar {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1rem 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.6rem;
            font-weight: 700;
            color: var(--cor-secundaria);
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .logo span {
            color: var(--cor-primaria);
        }

        .nav-links {
            list-style: none;
            display: flex;
            align-items: center;
            gap: 2rem;
        }

        .nav-links a {
            text-decoration: none;
            color: var(--cor-secundaria);
            font-weight: 500;
            font-size: 0.95rem;
            transition: color 0.3s ease;
        }

        .nav-links a:hover {
            color: var(--cor-primaria);
        }

        .btn-orcamento-nav {
            background-color: var(--cor-primaria);
            color: var(--cor-branco) !important;
            padding: 0.6rem 1.2rem;
            border-radius: 8px;
            font-weight: 600 !important;
            transition: background-color 0.3s ease !important;
        }

        .btn-orcamento-nav:hover {
            background-color: var(--cor-primaria-escura);
        }

        .menu-mobile-btn {
            display: none;
            background: none;
            border: none;
            font-size: 1.8rem;
            cursor: pointer;
            color: var(--cor-secundaria);
        }

        /* --- SEÇÃO HERO (DESTAQUE INICIAL) --- */
        .hero {
            background: linear-gradient(135deg, var(--cor-secundaria) 0%, #1e3a8a 100%);
            color: var(--cor-branco);
            padding: 6rem 2rem;
            text-align: center;
        }

        .hero-content {
            max-width: 800px;
            margin: 0 auto;
        }

        .hero h1 {
            font-size: 2.8rem;
            line-height: 1.2;
            margin-bottom: 1.2rem;
        }

        .hero p {
            font-size: 1.15rem;
            color: #cbd5e1;
            margin-bottom: 2.2rem;
            line-height: 1.6;
        }

        .hero-botoes {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
        }

        .btn-primario, .btn-secundario {
            padding: 0.9rem 1.8rem;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 600;
            transition: transform 0.2s ease, background-color 0.3s ease;
        }

        .btn-primario {
            background-color: var(--cor-primaria);
            color: var(--cor-branco);
        }

        .btn-primario:hover {
            background-color: var(--cor-primaria-escura);
            transform: translateY(-2px);
        }

        .btn-secundario {
            background-color: rgba(255, 255, 255, 0.1);
            color: var(--cor-branco);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .btn-secundario:hover {
            background-color: rgba(255, 255, 255, 0.2);
        }

        /* --- ESTILO GERAL DAS SEÇÕES --- */
        section {
            padding: 5rem 2rem;
            max-width: 1200px;
            margin: 0 auto;
        }

        .section-header {
            text-align: center;
            max-width: 650px;
            margin: 0 auto 3.5rem auto;
        }

        .section-header h2 {
            font-size: 2rem;
            color: var(--cor-secundaria);
            margin-bottom: 0.8rem;
        }

        .section-header p {
            color: var(--cor-texto-suave);
            line-height: 1.6;
        }

        /* --- SERVIÇOS PRESTADOS (COM IMAGENS) --- */
        .servicos-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }

        .servico-card {
            background: var(--cor-branco);
            border-radius: var(--raio-borda);
            overflow: hidden;
            box-shadow: var(--sombra-suave);
            transition: transform 0.3s ease;
            display: flex;
            flex-direction: column;
        }

        .servico-card:hover {
            transform: translateY(-5px);
        }

        .servico-card img {
            width: 100%;
            height: 210px;
            object-fit: cover;
            background-color: #e2e8f0;
        }

        .servico-info {
            padding: 1.5rem;
            flex-grow: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .servico-info h3 {
            color: var(--cor-secundaria);
            margin-bottom: 0.6rem;
            font-size: 1.25rem;
        }

        .servico-info p {
            color: var(--cor-texto-suave);
            font-size: 0.95rem;
            line-height: 1.5;
            margin-bottom: 1.2rem;
        }

        .link-saiba-mais {
            color: var(--cor-primaria);
            text-decoration: none;
            font-weight: 600;
            font-size: 0.9rem;
        }

        /* --- ORIGEM E VALORES DA EMPRESA --- */
        .sobre-bg {
            background-color: var(--cor-branco);
            max-width: 100%;
        }

        .sobre-container {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 3.5rem;
            align-items: center;
        }

        .sobre-texto h2 {
            font-size: 2rem;
            color: var(--cor-secundaria);
            margin-bottom: 1rem;
        }

        .sobre-texto p {
            line-height: 1.7;
            margin-bottom: 1.2rem;
            color: var(--cor-texto);
        }

        .valores-lista {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-top: 1.5rem;
        }

        .valor-item {
            background: var(--cor-fundo);
            padding: 1rem;
            border-radius: 8px;
            border-left: 4px solid var(--cor-primaria);
        }

        .valor-item strong {
            display: block;
            color: var(--cor-secundaria);
            margin-bottom: 0.3rem;
        }

        .valor-item span {
            font-size: 0.85rem;
            color: var(--cor-texto-suave);
        }

        .sobre-imagem img {
            width: 100%;
            border-radius: var(--raio-borda);
            box-shadow: var(--sombra-suave);
        }

        /* --- ÁREA DE COBERTURA --- */
        .cobertura-box {
            background: linear-gradient(to right, #e0f2fe, #f0f9ff);
            border: 1px solid #bae6fd;
            border-radius: var(--raio-borda);
            padding: 3rem;
            display: grid;
            grid-template-columns: 1.2fr 0.8fr;
            gap: 2rem;
            align-items: center;
        }

        .regioes-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.7rem;
            margin-top: 1.2rem;
        }

        .tag-regiao {
            background-color: var(--cor-branco);
            color: var(--cor-primaria-escura);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 600;
            box-shadow: 0 2px 5px rgba(0,0,0,0.04);
        }

        .cobertura-cta {
            background: var(--cor-branco);
            padding: 2rem;
            border-radius: var(--raio-borda);
            text-align: center;
            box-shadow: var(--sombra-suave);
        }

        .cobertura-cta h3 {
            color: var(--cor-secundaria);
            margin-bottom: 0.6rem;
        }

        .cobertura-cta p {
            font-size: 0.9rem;
            color: var(--cor-texto-suave);
            margin-bottom: 1.2rem;
        }

        /* --- RODAPÉ --- */
        footer {
            background-color: var(--cor-secundaria);
            color: #94a3b8;
            padding: 3rem 2rem 1.5rem 2rem;
        }

        .footer-grid {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 2rem;
            padding-bottom: 2rem;
            border-bottom: 1px solid #1e293b;
        }

        .footer-col h4 {
            color: var(--cor-branco);
            margin-bottom: 1rem;
        }

        .footer-col ul {
            list-style: none;
        }

        .footer-col ul li {
            margin-bottom: 0.6rem;
        }

        .footer-col a {
            color: #94a3b8;
            text-decoration: none;
            transition: color 0.2s;
        }

        .footer-col a:hover {
            color: var(--cor-destaque);
        }

        .footer-bottom {
            text-align: center;
            padding-top: 1.5rem;
            font-size: 0.85rem;
        }

        /* --- RESPONSIVIDADE (CELULARES E TABLETS) --- */
        @media (max-width: 768px) {
            .menu-mobile-btn {
                display: block;
            }

            .nav-links {
                display: none;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background-color: var(--cor-branco);
                padding: 1.5rem;
                box-shadow: 0 10px 15px rgba(0,0,0,0.08);
            }

            .nav-links.ativo {
                display: flex;
            }

            .hero h1 {
                font-size: 2rem;
            }

            .sobre-container,
            .cobertura-box {
                grid-template-columns: 1fr;
            }

            .valores-lista {
                grid-template-columns: 1fr;
            }
        }

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\js\busca.js

window.BuscaCatalogo = {
    normalizar(texto) {
        return String(texto || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    },

    bateComBusca(textoAlvo, termoBusca) {
        const termo = this.normalizar(termoBusca);
        if (!termo) return true;
        const palavras = termo.split(/\s+/);
        const alvo = this.normalizar(textoAlvo);
        return palavras.every((palavra) => alvo.includes(palavra));
    },

    vincularLimpar(input, botaoLimpar, aoAlterar) {
        if (!input || !botaoLimpar) return;

        const atualizar = () => {
            botaoLimpar.classList.toggle("visivel", input.value.length > 0);
            aoAlterar();
        };

        input.addEventListener("input", atualizar);
        botaoLimpar.addEventListener("click", () => {
            input.value = "";
            atualizar();
            input.focus();
        });
    }
};

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\js\catalogo.js

// js/catalogo.js
// Fonte única de dados de Serviços e Produtos da RefriBELO

window.CATALOGO_REFRIBELO = {
    servicos: [
        {
            id: 'srv-instalacao-split-12k',
            tipo: 'servico',
            categoria: 'residencial',
            categoriaLabel: 'Residencial',
            nome: 'Instalação de Ar-Condicionado Split (até 12.000 BTUs)',
            resumo: 'Montagem completa de equipamentos Hi-Wall, Cassete ou Piso-Teto seguindo especificações do fabricante para preservar a garantia.',
            destaques: [
                'Dimensionamento e posicionamento ideal do fluxo de ar',
                'Vácuo no sistema e teste de estanqueidade',
                'Teste de funcionamento e orientações de uso'
            ],
            preco: 380,
            imagem: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
            alt: 'Técnico instalando aparelho Split',
            ctaTexto: 'Pedir Orçamento de Instalação'
        },
        {
            id: 'srv-instalacao-split-30k',
            tipo: 'servico',
            categoria: 'residencial',
            categoriaLabel: 'Residencial',
            nome: 'Instalação Split Hi-Wall (18.000 a 30.000 BTUs)',
            resumo: 'Instalação de aparelhos de maior capacidade para salas amplas, áreas gourmet ou ambientes comerciais leves.',
            destaques: [
                'Verificação de alimentação elétrica e disjuntor',
                'Vácuo no sistema e teste de estanqueidade',
                'Comissionamento e teste completo de refrigeração'
            ],
            preco: 520,
            imagem: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
            alt: 'Instalação de Split de maior capacidade',
            ctaTexto: 'Pedir Orçamento de Instalação'
        },
        {
            id: 'srv-higienizacao',
            tipo: 'servico',
            categoria: 'manutencao',
            categoriaLabel: 'Higienização e Manutenção',
            nome: 'Limpeza Química e Higienização Completa',
            resumo: 'Remoção de poeira, mofo, bactérias e odores da evaporadora e serpentinas, favorecendo um ar mais saudável e menor gasto de luz.',
            destaques: [
                'Lavagem de filtros, bandeja de dreno e turbina',
                'Aplicação de produtos bactericidas adequados',
                'Verificação de correntes elétricas e rendimento'
            ],
            preco: 190,
            imagem: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80',
            alt: 'Higienização e limpeza de evaporadora',
            ctaTexto: 'Agendar Higienização'
        },
        {
            id: 'srv-corretiva-gas',
            tipo: 'servico',
            categoria: 'manutencao',
            categoriaLabel: 'Higienização e Manutenção',
            nome: 'Manutenção Corretiva e Carga de Gás',
            resumo: 'Identificação de falhas, correção de vazamentos, troca de componentes e reposição de fluido refrigerante com precisão técnica.',
            destaques: [
                'Diagnóstico de códigos de erro e placas eletrônicas',
                'Detecção e reparo de vazamentos na linha frigorígena',
                'Recarga de fluido refrigerante por balança/pressão'
            ],
            preco: 220,
            imagem: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80',
            alt: 'Diagnóstico técnico e manutenção corretiva',
            ctaTexto: 'Solicitar Diagnóstico'
        },
        {
            id: 'srv-comercial',
            tipo: 'servico',
            categoria: 'comercial',
            categoriaLabel: 'Comercial',
            nome: 'Refrigeração Comercial e Câmaras Frias',
            resumo: 'Atendimento para mercados, restaurantes, farmácias e escritórios, mantendo a estabilidade térmica de câmaras, expositores e climatizadores.',
            destaques: [
                'Manutenção em balcões expositores, freezers e câmaras',
                'Planos periódicos para evitar paradas críticas',
                'Suporte técnico ágil para operação contínua'
            ],
            preco: 290,
            imagem: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80',
            alt: 'Refrigeração comercial e balcões refrigerados',
            ctaTexto: 'Consultar Atendimento Comercial'
        }
    ],
    produtos: [
        {
            id: 'prd-split-inverter-8k',
            tipo: 'produto',
            categoria: 'climatizadores',
            categoriaLabel: 'Ar-Condicionado',
            nome: 'Split Hi-Wall Inverter 8.000 BTUs',
            resumo: 'Ideal para quartos e salas de pequeno porte, unindo economia de energia, operação silenciosa e climatização estável.',
            destaques: [
                'Ciclo: Frio / Tecnologia Inverter',
                'Tensão: 220V',
                'Garantia do fabricante'
            ],
            preco: 1600,
            imagem: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
            alt: 'Aparelho de ar-condicionado Split Hi-Wall',
            ctaTexto: 'Consultar Disponibilidade'
        },
        {
            id: 'prd-split-inverter-12k',
            tipo: 'produto',
            categoria: 'climatizadores',
            categoriaLabel: 'Ar-Condicionado',
            nome: 'Split Hi-Wall Inverter 12.000 BTUs',
            resumo: 'Ideal para quartos e salas de médio porte, unindo economia de energia, operação silenciosa e climatização estável.',
            destaques: [
                'Ciclo: Frio / Tecnologia Inverter',
                'Tensão: 220V',
                'Garantia do fabricante'
            ],
            preco: 2150,
            imagem: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
            alt: 'Aparelho de ar-condicionado Split Hi-Wall',
            ctaTexto: 'Consultar Disponibilidade'
        },
        {
            id: 'prd-split-24k',
            tipo: 'produto',
            categoria: 'climatizadores',
            categoriaLabel: 'Ar-Condicionado',
            nome: 'Split Hi-Wall 24.000 BTUs',
            resumo: 'Indicado para ambientes amplos, escritórios ou espaços integrados que exigem maior vazão de ar e resfriamento rápido.',
            destaques: [
                'Capacidade: 24.000 BTUs',
                'Tensão: 220V',
                'Pronto para instalação residencial ou comercial'
            ],
            preco: 3490,
            imagem: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80',
            alt: 'Aparelho Split de maior capacidade',
            ctaTexto: 'Consultar Disponibilidade'
        },
        {
            id: 'prd-gas-r410a',
            tipo: 'produto',
            categoria: 'insumos',
            categoriaLabel: 'Gás, Tubos e Insumos',
            nome: 'Fluido Refrigerante R-410A (Cilindro 900g)',
            resumo: 'Gás refrigerante de alta pureza voltado para sistemas Split e Inverter compatíveis, ideal para reposições e cargas técnicas.',
            destaques: [
                'Tipo: R-410A',
                'Peso líquido: 900g',
                'Uso técnico especializado'
            ],
            preco: 145,
            imagem: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80',
            alt: 'Cilindro de fluido refrigerante e insumos técnicos',
            ctaTexto: 'Consultar Disponibilidade'
        },
        {
            id: 'prd-kit-cobre-5m',
            tipo: 'produto',
            categoria: 'insumos',
            categoriaLabel: 'Gás, Tubos e Insumos',
            nome: 'Kit Tubulação de Cobre + Esponjoso (5m)',
            resumo: 'Conjunto com tubos de cobre e isolamento térmico revestido para interligação segura entre unidade evaporadora e condensadora.',
            destaques: [
                'Comprimento: 5 metros',
                'Isolamento térmico de alta densidade',
                'Resistente às variações externas'
            ],
            preco: 260,
            imagem: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80',
            alt: 'Kit de tubulação de cobre e isolamento térmico',
            ctaTexto: 'Consultar Disponibilidade'
        },
        {
            id: 'prd-suporte-condensadora',
            tipo: 'produto',
            categoria: 'insumos',
            categoriaLabel: 'Gás, Tubos e Insumos',
            nome: 'Suporte Metálico Reforçado para Condensadora',
            resumo: 'Estrutura com pintura eletrostática e coxins antivibração para fixação firme de condensadoras em fachadas e paredes.',
            destaques: [
                'Aço reforçado com tratamento anticorrosivo',
                'Acompanha buchas e coxins de borracha',
                'Compatível com linhas Split padrão'
            ],
            preco: 75,
            imagem: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
            alt: 'Suporte metálico para unidade condensadora externa',
            ctaTexto: 'Consultar Disponibilidade'
        },
        {
            id: 'prd-expositor-300l',
            tipo: 'produto',
            categoria: 'comercial',
            categoriaLabel: 'Expositores e Comercial',
            nome: 'Expositor Refrigerado Vertical 300L',
            resumo: 'Equipamento robusto para bares, lanchonetes, conveniências e mercearias, mantendo bebidas e itens na temperatura ideal.',
            destaques: [
                'Capacidade: 300 litros',
                'Porta com fechamento automático e iluminação',
                'Uso comercial contínuo'
            ],
            preco: 3890,
            imagem: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80',
            alt: 'Cervejeira e expositor refrigerado comercial',
            ctaTexto: 'Consultar Disponibilidade'
        }
    ]
};

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\js\script.js

// Controle do menu responsivo para dispositivos móveis
const btnMenuMobile = document.getElementById('btnMenuMobile');
const navLinks = document.getElementById('navLinks');

btnMenuMobile.addEventListener('click', () => {
navLinks.classList.toggle('ativo');
            
// Alterna o ícone entre hambúrguer (☰) e fechar (✕)
if (navLinks.classList.contains('ativo')) {
    btnMenuMobile.textContent = '✕';
} else {
    btnMenuMobile.textContent = '☰';
    }
});

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\feedback.html

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Veja avaliações de clientes da RefriBELO e envie seu feedback sobre nossos serviços de refrigeração e climatização.">
    <title>Feedback de Clientes | RefriBELO Climatização e Refrigeração</title>

    <!-- Fonte Google Fonts: Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">

    <!-- CSS principal do site -->
    <link rel="stylesheet" href="css/style.css">

    <!-- Estilos específicos da página de feedback -->
    <style>
        .page-banner {
            background: linear-gradient(135deg, var(--cor-secundaria) 0%, #1e3a8a 100%);
            color: var(--cor-branco);
            padding: 4rem 2rem;
            text-align: center;
        }

        .page-banner h1 {
            font-size: 2.3rem;
            margin-bottom: 0.8rem;
        }

        .page-banner p {
            max-width: 680px;
            margin: 0 auto;
            color: #cbd5e1;
            line-height: 1.6;
        }

        .resumo-avaliacoes {
            background-color: var(--cor-branco);
            border-radius: var(--raio-borda);
            padding: 2rem;
            box-shadow: var(--sombra-suave);
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 1.5rem;
            margin-bottom: 3rem;
        }

        .nota-destaque {
            display: flex;
            align-items: center;
            gap: 1.2rem;
        }

        .nota-numero {
            font-size: 3rem;
            font-weight: 700;
            color: var(--cor-secundaria);
            line-height: 1;
        }

        .estrelas {
            color: #f59e0b;
            font-size: 1.2rem;
            letter-spacing: 2px;
        }

        .feedback-layout {
            display: grid;
            grid-template-columns: 1.35fr 1fr;
            gap: 2.5rem;
            align-items: start;
        }

        .avaliacoes-lista {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .avaliacao-card {
            background-color: var(--cor-branco);
            border-radius: var(--raio-borda);
            padding: 1.5rem;
            box-shadow: var(--sombra-suave);
            border-left: 4px solid var(--cor-primaria);
        }

        .avaliacao-topo {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 1rem;
            margin-bottom: 0.75rem;
        }

        .cliente-nome {
            font-weight: 700;
            color: var(--cor-secundaria);
            font-size: 1.05rem;
        }

        .cliente-servico {
            display: block;
            font-size: 0.85rem;
            color: var(--cor-primaria-escura);
            font-weight: 600;
            margin-top: 0.2rem;
        }

        .avaliacao-comentario {
            color: var(--cor-texto);
            line-height: 1.6;
            font-size: 0.95rem;
            margin-bottom: 0.8rem;
        }

        .avaliacao-data {
            font-size: 0.8rem;
            color: var(--cor-texto-suave);
        }

        .formulario-box {
            background-color: var(--cor-branco);
            border-radius: var(--raio-borda);
            padding: 2rem;
            box-shadow: var(--sombra-suave);
        }

        .formulario-box h2 {
            color: var(--cor-secundaria);
            font-size: 1.5rem;
            margin-bottom: 0.5rem;
        }

        .formulario-box > p {
            color: var(--cor-texto-suave);
            font-size: 0.92rem;
            margin-bottom: 1.5rem;
            line-height: 1.5;
        }

        .campo-grupo {
            margin-bottom: 1.15rem;
        }

        .campo-grupo label {
            display: block;
            font-weight: 600;
            color: var(--cor-secundaria);
            margin-bottom: 0.4rem;
            font-size: 0.9rem;
        }

        .campo-grupo input,
        .campo-grupo select,
        .campo-grupo textarea {
            width: 100%;
            padding: 0.75rem 0.9rem;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            font-family: inherit;
            font-size: 0.95rem;
            color: var(--cor-texto);
            background-color: var(--cor-fundo);
        }

        .campo-grupo input:focus,
        .campo-grupo select:focus,
        .campo-grupo textarea:focus {
            outline: none;
            border-color: var(--cor-primaria);
            background-color: var(--cor-branco);
        }

        .campo-grupo textarea {
            min-height: 110px;
            resize: vertical;
        }

        .btn-enviar {
            width: 100%;
            border: none;
            cursor: pointer;
            font-family: inherit;
            font-size: 1rem;
        }

        .mensagem-status {
            margin-top: 1rem;
            padding: 0.85rem 1rem;
            border-radius: 8px;
            font-size: 0.9rem;
            font-weight: 600;
            display: none;
        }

        .mensagem-status.sucesso {
            display: block;
            background-color: #dcfce7;
            color: #166534;
        }

        .mensagem-status.erro {
            display: block;
            background-color: #fee2e2;
            color: #991b1b;
        }

        @media (max-width: 900px) {
            .feedback-layout {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>

    <!-- 1. BARRA SUPERIOR -->
    <header>
        <nav class="navbar">
            <a href="index.html" class="logo">❄️ Refri<span>BELO</span></a>

            <button class="menu-mobile-btn" id="btnMenuMobile" aria-label="Abrir menu">☰</button>

            <ul class="nav-links" id="navLinks">
                <li><a href="servicos.html">Serviços</a></li>
                <li><a href="produtos.html">Produtos</a></li>                
                <li><a href="feedback.html">Feedback</a></li>
                <li><a href="https://wa.me/5598999999999?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20RefriBELO%20e%20gostaria%20de%20atendimento." target="_blank" rel="noopener noreferrer">Contate-nos</a></li>
                <li><a href="orcamento.html" class="btn-orcamento-nav">Orçamento Rápido</a></li>
            </ul>
        </nav>
    </header>

    <!-- 2. CABEÇALHO DA PÁGINA -->
    <main>
        <section class="page-banner">
            <h1>O Que Nossos Clientes Dizem</h1>
            <p>A confiança de quem já contratou a RefriBELO é o nosso principal indicador de qualidade. Compartilhe também a sua experiência.</p>
        </section>

        <!-- 3. RESUMO E AVALIAÇÕES -->
        <section aria-label="Avaliações de clientes e envio de feedback">
            <div class="resumo-avaliacoes">
                <div class="nota-destaque">
                    <span class="nota-numero" id="mediaNota">4.9</span>
                    <div>
                        <div class="estrelas" aria-label="4.9 de 5 estrelas">★★★★★</div>
                        <p style="font-size: 0.9rem; color: var(--cor-texto-suave); margin-top: 0.25rem;">
                            Média baseada em <strong id="totalAvaliacoes">3</strong> avaliações recentes
                        </p>
                    </div>
                </div>
                <a href="#formFeedback" class="btn-primario">Deixar Minha Avaliação</a>
            </div>

            <div class="feedback-layout">
                <!-- Coluna esquerda: lista de depoimentos -->
                <div class="avaliacoes-lista" id="listaAvaliacoes">
                    <article class="avaliacao-card" data-nota="5">
                        <div class="avaliacao-topo">
                            <div>
                                <span class="cliente-nome">Marcos Vinicius</span>
                                <span class="cliente-servico">Instalação de Ar-Condicionado Split • Cohama</span>
                            </div>
                            <span class="estrelas" aria-label="5 de 5 estrelas">★★★★★</span>
                        </div>
                        <p class="avaliacao-comentario">"Equipe muito pontual e cuidadosa. Fizeram o vácuo corretamente, deixaram o ambiente limpo após a instalação e explicaram como manter o aparelho em bom estado."</p>
                        <span class="avaliacao-data">Publicado em 18/11/2026</span>
                    </article>

                    <article class="avaliacao-card" data-nota="5">
                        <div class="avaliacao-topo">
                            <div>
                                <span class="cliente-nome">Camila Nogueira</span>
                                <span class="cliente-servico">Higienização e Preventiva • Renascença</span>
                            </div>
                            <span class="estrelas" aria-label="5 de 5 estrelas">★★★★★</span>
                        </div>
                        <p class="avaliacao-comentario">"O ar do quarto estava com cheiro forte e demorando a gelar. Após a higienização completa da RefriBELO, o desempenho voltou ao normal e o ambiente ficou bem mais agradável."</p>
                        <span class="avaliacao-data">Publicado em 04/11/2026</span>
                    </article>

                    <article class="avaliacao-card" data-nota="5">
                        <div class="avaliacao-topo">
                            <div>
                                <span class="cliente-nome">Rafael Tavares</span>
                                <span class="cliente-servico">Refrigeração Comercial • São Luís - Centro</span>
                            </div>
                            <span class="estrelas" aria-label="5 de 5 estrelas">★★★★★</span>
                        </div>
                        <p class="avaliacao-comentario">"Atendimento rápido para o nosso balcão refrigerado. Diagnóstico direto, preço justo e resolução no mesmo dia sem atrapalhar o movimento da loja."</p>
                        <span class="avaliacao-data">Publicado em 22/10/2026</span>
                    </article>
                </div>

                <!-- Coluna direita: formulário de novo feedback -->
                <aside class="formulario-box" id="formFeedback">
                    <h2>Enviar Novo Feedback</h2>
                    <p>Conte como foi o atendimento da RefriBELO no seu projeto ou manutenção.</p>

                    <form id="feedbackForm" novalidate>
                        <div class="campo-grupo">
                            <label for="nomeCliente">Seu nome</label>
                            <input type="text" id="nomeCliente" name="nomeCliente" placeholder="Ex.: Ana Paula Costa" required>
                        </div>

                        <div class="campo-grupo">
                            <label for="bairroCliente">Bairro ou região</label>
                            <input type="text" id="bairroCliente" name="bairroCliente" placeholder="Ex.: Calhau" required>
                        </div>

                        <div class="campo-grupo">
                            <label for="tipoServico">Serviço realizado</label>
                            <select id="tipoServico" name="tipoServico" required>
                                <option value="">Selecione uma opção</option>
                                <option value="Instalação de Ar-Condicionado Split">Instalação de Ar-Condicionado Split</option>
                                <option value="Higienização e Preventiva">Higienização e Preventiva</option>
                                <option value="Manutenção Corretiva e Carga de Gás">Manutenção Corretiva e Carga de Gás</option>
                                <option value="Refrigeração Comercial">Refrigeração Comercial</option>
                            </select>
                        </div>

                        <div class="campo-grupo">
                            <label for="notaEstrelas">Sua avaliação</label>
                            <select id="notaEstrelas" name="notaEstrelas" required>
                                <option value="5">★★★★★ — Excelente (5/5)</option>
                                <option value="4">★★★★☆ — Muito bom (4/5)</option>
                                <option value="3">★★★☆☆ — Bom (3/5)</option>
                                <option value="2">★★☆☆☆ — Regular (2/5)</option>
                                <option value="1">★☆☆☆☆ — Insatisfeito (1/5)</option>
                            </select>
                        </div>

                        <div class="campo-grupo">
                            <label for="comentarioCliente">Seu comentário</label>
                            <textarea id="comentarioCliente" name="comentarioCliente" placeholder="Escreva sua experiência com a equipe e o serviço prestado..." required></textarea>
                        </div>

                        <button type="submit" class="btn-primario btn-enviar">Publicar Feedback</button>

                        <div id="mensagemFeedback" class="mensagem-status" role="status" aria-live="polite"></div>
                    </form>
                </aside>
            </div>
        </section>
    </main>

    <!-- 4. RODAPÉ -->
    <footer>
        <div class="footer-grid">
            <div class="footer-col">
                <h4>❄️ RefriBELO</h4>
                <p>Climatização inteligente, instalação e manutenção preventiva com qualidade garantida.</p>
            </div>
            <div class="footer-col">
                <h4>Navegação</h4>
                <ul>
                    <li><a href="index.html">Início</a></li>
                    <li><a href="servicos.html">Serviços</a></li>
                    <li><a href="feedback.html">Feedback de Clientes</a></li>
                    <li><a href="orcamento.html">Orçamento Rápido</a></li>
                    <li><a href="contate-nos.html">Contate-nos</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Atendimento</h4>
                <ul>
                    <li>Segunda a Sexta: 08h às 18h</li>
                    <li>Sábado: 08h às 13h</li>
                    <li>WhatsApp: (98) 99999-9999</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2026 RefriBELO Refrigeração e Climatização. Todos os direitos reservados.</p>
        </div>
    </footer>

    <!-- Script global (menu mobile, etc.) -->
    <script src="js/script.js"></script>

    <!-- Interatividade local do formulário de feedback -->
    <script>
        const feedbackForm = document.getElementById('feedbackForm');
        const listaAvaliacoes = document.getElementById('listaAvaliacoes');
        const mensagemFeedback = document.getElementById('mensagemFeedback');
        const mediaNotaEl = document.getElementById('mediaNota');
        const totalAvaliacoesEl = document.getElementById('totalAvaliacoes');

        function formatarEstrelas(nota) {
            const preenchidas = '★'.repeat(nota);
            const vazias = '☆'.repeat(5 - nota);
            return preenchidas + vazias;
        }

        function atualizarResumo() {
            const cards = listaAvaliacoes.querySelectorAll('.avaliacao-card');
            let soma = 0;

            cards.forEach((card) => {
                soma += Number(card.dataset.nota || 5);
            });

            const total = cards.length;
            const media = total > 0 ? (soma / total).toFixed(1) : '0.0';

            mediaNotaEl.textContent = media;
            totalAvaliacoesEl.textContent = total;
        }

        function escaparHTML(texto) {
            const div = document.createElement('div');
            div.textContent = texto;
            return div.innerHTML;
        }

        feedbackForm.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const nome = document.getElementById('nomeCliente').value.trim();
            const bairro = document.getElementById('bairroCliente').value.trim();
            const servico = document.getElementById('tipoServico').value;
            const nota = Number(document.getElementById('notaEstrelas').value);
            const comentario = document.getElementById('comentarioCliente').value.trim();

            if (!nome || !bairro || !servico || !comentario) {
                mensagemFeedback.textContent = 'Preencha todos os campos antes de enviar seu feedback.';
                mensagemFeedback.className = 'mensagem-status erro';
                return;
            }

            const dataAtual = new Date().toLocaleDateString('pt-BR');
            const novoCard = document.createElement('article');
            novoCard.className = 'avaliacao-card';
            novoCard.dataset.nota = String(nota);

            novoCard.innerHTML = `
                <div class="avaliacao-topo">
                    <div>
                        <span class="cliente-nome">${escaparHTML(nome)}</span>
                        <span class="cliente-servico">${escaparHTML(servico)} • ${escaparHTML(bairro)}</span>
                    </div>
                    <span class="estrelas" aria-label="${nota} de 5 estrelas">${formatarEstrelas(nota)}</span>
                </div>
                <p class="avaliacao-comentario">"${escaparHTML(comentario)}"</p>
                <span class="avaliacao-data">Publicado em ${dataAtual}</span>
            `;

            listaAvaliacoes.prepend(novoCard);
            atualizarResumo();

            feedbackForm.reset();
            mensagemFeedback.textContent = 'Obrigado! Seu feedback foi adicionado à página.';
            mensagemFeedback.className = 'mensagem-statuscesso';
            mensagemFeedback.className = 'mensagem-status sucesso';
        });
    </script>
</body>
</html>

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\index.html

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="RefriBELO - Especialistas em climatização, instalação, manutenção e refrigeração comercial e residencial.">
    <title>RefriBELO | Climatização e Refrigeração</title>
    
    <!-- Fonte Google Fonts: Inter para um visual limpo e moderno -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">

    <!-- Vincula o arquivo CSS externo -->
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

    <!-- 1. BARRA SUPERIOR (NAVEGAÇÃO PARA OUTRAS PÁGINAS) -->
    <header>
        <nav class="navbar">
            <a href="index.html" class="logo">❄️ Refri<span>BELO</span></a>
            
            <button class="menu-mobile-btn" id="btnMenuMobile" aria-label="Abrir menu">☰</button>

            <ul class="nav-links" id="navLinks">
                <li><a href="produtos.html">Produtos</a></li>
                <li><a href="servicos.html">Serviços</a></li>
                <li><a href="feedback.html">Feedback</a></li>
                <li><a href="https://wa.me/5598999999999?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20RefriBELO%20e%20gostaria%20de%20atendimento." target="_blank" rel="noopener noreferrer">Contate-nos</a></li>
                <li><a href="orcamento.html" class="btn-orcamento-nav">Orçamento Rápido</a></li>
            </ul>
        </nav>
    </header>

    <!-- 2. HERO SECTION (BOAS-VINDAS E CHAMADA PRINCIPAL) -->
    <main>
        <section class="hero">
            <div class="hero-content">
                <h1>Conforto térmico e eficiência para sua casa ou empresa</h1>
                <p>A RefriBELO oferece soluções completas em instalação, manutenção preventiva e corretiva de sistemas de ar-condicionado e refrigeração com garantia e agilidade.</p>
                <div class="hero-botoes">
                    <a href="orcamento.html" class="btn-primario">Solicitar Orçamento Rápido</a>
                    <a href="servicos.html" class="btn-secundario">Conhecer Nossos Serviços</a>
                </div>
            </div>
        </section>

        <!-- 3. SERVIÇOS PRESTADOS (COM IMAGENS) -->
        <section id="servicos">
            <div class="section-header">
                <h2>Nossos Principais Serviços</h2>
                <p>Trabalhamos com equipamentos residenciais e comerciais, seguindo rigorosamente as normas técnicas dos fabricantes.</p>
            </div>

            <div class="servicos-grid">
                <!-- Card 1 -->
                <article class="servico-card">
                    <!-- Substitua o src pelo caminho da sua imagem local, ex: img/instalacao.jpg -->
                    <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80" alt="Técnico instalando ar-condicionado split">
                    <div class="servico-info">
                        <div>
                            <h3>Instalação de Ar-Condicionado</h3>
                            <p>Instalação limpa e segura de modelos Split, Cassete, Piso-Teto e Multi-Split com teste de estanqueidade e vácuo no sistema.</p>
                        </div>
                        <a href="servicos.html" class="link-saiba-mais">Ver detalhes →</a>
                    </div>
                </article>

                <!-- Card 2 -->
                <article class="servico-card">
                    <img src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80" alt="Manutenção e higienização de ar-condicionado">
                    <div class="servico-info">
                        <div>
                            <h3>Higienização e Preventiva</h3>
                            <p>Limpeza profunda contra fungos e bactérias, melhorando a qualidade do ar e reduzindo o consumo de energia elétrica.</p>
                        </div>
                        <a href="servicos.html" class="link-saiba-mais">Ver detalhes →</a>
                    </div>
                </article>

                <!-- Card 3 -->
                <article class="servico-card">
                    <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80" alt="Manutenção de refrigeração comercial">
                    <div class="servico-info">
                        <div>
                            <h3>Refrigeração Comercial</h3>
                            <p>Manutenção corretiva, recarga de fluido refrigerante e suporte técnico para câmaras frias, balcões e climatização empresarial.</p>
                        </div>
                        <a href="servicos.html" class="link-saiba-mais">Ver detalhes →</a>
                    </div>
                </article>
            </div>
        </section>

        <!-- 4. ORIGEM E VALORES DA EMPRESA -->
        <div class="sobre-bg">
            <section id="sobre" class="sobre-container">
                <div class="sobre-texto">
                    <h2>Nossa Origem e Valores</h2>
                    <p>A <strong>RefriBELO</strong> nasceu do propósito de transformar o atendimento no setor de climatização, unindo conhecimento técnico especializado à transparência no relacionamento com cada cliente.</p>
                    <p>Desde o início das nossas operações, entendemos que refrigeração não é apenas sobre máquinas, mas sobre bem-estar, saúde e preservação do patrimônio de famílias e negócios.</p>

                    <div class="valores-lista">
                        <div class="valor-item">
                            <strong>Transparência</strong>
                            <span>Diagnósticos honestos e orçamentos claros, sem surpresas.</span>
                        </div>
                        <div class="valor-item">
                            <strong>Pontualidade</strong>
                            <span>Respeito rigoroso aos horários agendados com você.</span>
                        </div>
                        <div class="valor-item">
                            <strong>Excelência Técnica</strong>
                            <span>Equipe atualizada com as tecnologias Inverter e normas técnicas.</span>
                        </div>
                        <div class="valor-item">
                            <strong>Garantia e Segurança</strong>
                            <span>Uso de ferramentas adequadas e garantia em todos os serviços.</span>
                        </div>
                    </div>
                </div>

                <div class="sobre-imagem">
                    <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=700&q=80" alt="Equipe técnica RefriBELO">
                </div>
            </section>
        </div>

        <!-- 5. ÁREA DE COBERTURA -->
        <section id="cobertura">
            <div class="cobertura-box">
                <div>
                    <h2>Onde a RefriBELO Atua</h2>
                    <p style="margin-top: 0.8rem; line-height: 1.6;">Contamos com equipes móveis equipadas para atender chamados residenciais, comerciais e corporativos com agilidade em toda a região metropolitana:</p>
                    
                    <!-- Personalize as regiões abaixo de acordo com a atuação real da empresa -->
                    <div class="regioes-tags">
                        <span class="tag-regiao">📍 São Luís - Centro</span>
                        <span class="tag-regiao">📍 Renascença & Ponta d'Areia</span>
                        <span class="tag-regiao">📍 Cohama & Turu</span>
                        <span class="tag-regiao">📍 Calhau & Olho d'Água</span>
                        <span class="tag-regiao">📍 São José de Ribamar</span>
                        <span class="tag-regiao">📍 Paço do Lumiar</span>
                    </div>
                </div>

                <div class="cobertura-cta">
                    <h3>Não encontrou seu bairro?</h3>
                    <p>Consulte nossa equipe para verificar disponibilidade de deslocamento para projetos especiais.</p>
                    <a href="contate-nos.html" class="btn-primario" style="display: inline-block;">Falar com Atendente</a>
                </div>
            </div>
        </section>
    </main>

    <!-- 6. RODAPÉ -->
    <footer>
        <div class="footer-grid">
            <div class="footer-col">
                <h4>❄️ RefriBELO</h4>
                <p>Climatização inteligente, instalação e manutenção preventiva com qualidade garantida.</p>
            </div>
            <div class="footer-col">
                <h4>Navegação</h4>
                <ul>
                    <li><a href="servicos.html">Serviços</a></li>
                    <li><a href="feedback.html">Feedback de Clientes</a></li>
                    <li><a href="orcamento.html">Orçamento Rápido</a></li>
                    <li><a href="contate-nos.html">Contate-nos</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Atendimento</h4>
                <ul>
                    <li>Segunda a Sexta: 08h às 18h</li>
                    <li>Sábado: 08h às 13h</li>
                    <li>WhatsApp: (98) 99999-9999</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2026 RefriBELO Refrigeração e Climatização. Todos os direitos reservados.</p>
        </div>
    </footer>

    <!-- Vincula o arquivo JS externo -->
    <script src="js/script.js"></script>
</body>
</html>

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\orcamento.html

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Monte seu orçamento rápido com a RefriBELO escolhendo entre Serviços e Produtos e envie direto pelo WhatsApp.">
    <title>Orçamento Rápido | RefriBELO Climatização e Refrigeração</title>

    <!-- Fonte Google Fonts: Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">

    <!-- CSS principal do site -->
    <link rel="stylesheet" href="css/style.css">

    <!-- Estilos específicos da página de orçamento -->
    <style>
        .page-banner {
            background: linear-gradient(135deg, var(--cor-secundaria) 0%, #1e3a8a 100%);
            color: var(--cor-branco);
            padding: 4rem 2rem;
            text-align: center;
        }

        .page-banner h1 {
            font-size: 2.3rem;
            margin-bottom: 0.8rem;
        }

        .page-banner p {
            max-width: 680px;
            margin: 0 auto;
            color: #cbd5e1;
            line-height: 1.6;
        }

        .orcamento-layout {
            display: grid;
            grid-template-columns: 1.35fr 0.95fr;
            gap: 2.5rem;
            align-items: start;
        }

        .abas-tipo {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 1.5rem;
        }

        .aba-btn {
            background-color: var(--cor-branco);
            color: var(--cor-secundaria);
            border: 1px solid #cbd5e1;
            padding: 0.65rem 1.25rem;
            border-radius: 20px;
            font-family: inherit;
            font-size: 0.92rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.25s ease;
        }

        .aba-btn:hover,
        .aba-btn.ativa {
            background-color: var(--cor-primaria);
            color: var(--cor-branco);
            border-color: var(--cor-primaria);
        }

        .grupo-catalogo {
            margin-bottom: 2rem;
        }

        .grupo-titulo {
            font-size: 1.25rem;
            color: var(--cor-secundaria);
            margin-bottom: 1rem;
            padding-bottom: 0.45rem;
            border-bottom: 2px solid #e2e8f0;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .grupo-contador {
            font-size: 0.85rem;
            font-weight: 600;
            color: var(--cor-texto-suave);
        }

        .catalogo-itens {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .item-catalogo {
            background-color: var(--cor-branco);
            border-radius: var(--raio-borda);
            padding: 1.35rem 1.5rem;
            box-shadow: var(--sombra-suave);
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1.25rem;
            border: 1px solid #e2e8f0;
        }

        .badge-tipo {
            display: inline-block;
            font-size: 0.72rem;
            font-weight: 700;
            text-transform: uppercase;
            padding: 0.2rem 0.6rem;
            border-radius: 999px;
            margin-bottom: 0.45rem;
        }

        .badge-servico {
            background-color: #e0f2fe;
            color: var(--cor-primaria-escura);
        }

        .badge-produto {
            background-color: #fef3c7;
            color: #92400e;
        }

        .item-info h3 {
            font-size: 1.1rem;
            color: var(--cor-secundaria);
            margin-bottom: 0.3rem;
        }

        .item-info p {
            font-size: 0.9rem;
            color: var(--cor-texto-suave);
            line-height: 1.5;
            margin-bottom: 0.55rem;
        }

        .preco-estimado {
            font-size: 1.05rem;
            font-weight: 700;
            color: var(--cor-primaria-escura);
        }

        .btn-adicionar {
            background-color: var(--cor-primaria);
            color: var(--cor-branco);
            border: none;
            border-radius: 8px;
            padding: 0.7rem 1.1rem;
            font-family: inherit;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            white-space: nowrap;
            transition: background-color 0.25s ease, transform 0.2s ease;
        }

        .btn-adicionar:hover {
            background-color: var(--cor-primaria-escura);
            transform: translateY(-1px);
        }

        .carrinho-box {
            background-color: var(--cor-branco);
            border-radius: var(--raio-borda);
            padding: 1.75rem;
            box-shadow: var(--sombra-suave);
            position: sticky;
            top: 5.5rem;
            border-top: 4px solid var(--cor-primaria);
        }

        .carrinho-box h2 {
            font-size: 1.35rem;
            color: var(--cor-secundaria);
            margin-bottom: 0.35rem;
        }

        .aviso-ficticio {
            font-size: 0.8rem;
            color: var(--cor-texto-suave);
            margin-bottom: 1.25rem;
            line-height: 1.4;
        }

        .carrinho-vazio {
            text-align: center;
            padding: 2rem 1rem;
            background-color: var(--cor-fundo);
            border-radius: 8px;
            color: var(--cor-texto-suave);
            font-size: 0.92rem;
            margin-bottom: 1.25rem;
        }

        .lista-carrinho {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
            margin-bottom: 1.25rem;
            max-height: 300px;
            overflow-y: auto;
        }

        .item-carrinho {
            background-color: var(--cor-fundo);
            border-radius: 8px;
            padding: 0.85rem;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .item-carrinho-topo {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 0.5rem;
        }

        .item-carrinho-nome {
            font-weight: 600;
            color: var(--cor-secundaria);
            font-size: 0.92rem;
        }

        .item-carrinho-tipo {
            display: block;
            font-size: 0.75rem;
            color: var(--cor-texto-suave);
            margin-top: 0.15rem;
        }

        .btn-remover {
            background: none;
            border: none;
            color: #dc2626;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
            font-family: inherit;
        }

        .item-carrinho-base {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.88rem;
        }

        .controles-qtd {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
        }

        .btn-qtd {
            width: 24px;
            height: 24px;
            border-radius: 6px;
            border: 1px solid #cbd5e1;
            background-color: var(--cor-branco);
            color: var(--cor-secundaria);
            font-weight: 700;
            cursor: pointer;
        }

        .subtotal-linha {
            font-weight: 700;
            color: var(--cor-secundaria);
        }

        .resumo-total {
            border-top: 1px solid #e2e8f0;
            padding-top: 1rem;
            margin-bottom: 1.25rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--cor-secundaria);
        }

        .total-valor {
            color: var(--cor-primaria-escura);
            font-size: 1.3rem;
        }

        .dados-cliente {
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
            margin-bottom: 1.25rem;
        }

        .campo-simples label {
            display: block;
            font-size: 0.85rem;
            font-weight: 600;
            color: var(--cor-secundaria);
            margin-bottom: 0.3rem;
        }

        .campo-simples input,
        .campo-simples textarea {
            width: 100%;
            padding: 0.65rem 0.8rem;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            font-family: inherit;
            font-size: 0.9rem;
            color: var(--cor-texto);
            background-color: var(--cor-fundo);
        }

        .campo-simples textarea {
            min-height: 70px;
            resize: vertical;
        }

        .btn-whatsapp {
            width: 100%;
            background-color: #16a34a;
            color: var(--cor-branco);
            border: none;
            border-radius: 8px;
            padding: 0.95rem 1.2rem;
            font-family: inherit;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: background-color 0.25s ease;
        }

        .btn-whatsapp:hover {
            background-color: #15803d;
        }

        .alerta-orcamento {
            margin-top: 0.85rem;
            padding: 0.75rem;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 600;
            display: none;
        }

        .alerta-orcamento.erro {
            display: block;
            background-color: #fee2e2;
            color: #991b1b;
        }

        .oculto {
            display: none;
        }

        @media (max-width: 900px) {
            .orcamento-layout {
                grid-template-columns: 1fr;
            }

            .carrinho-box {
                position: static;
            }

            .item-catalogo {
                flex-direction: column;
                align-items: flex-start;
            }

            .btn-adicionar {
                width: 100%;
            }
        }

        
    </style>
</head>
<body>

    <!-- 1. BARRA SUPERIOR -->
    <header>
        <nav class="navbar">
            <a href="index.html" class="logo">❄️ Refri<span>BELO</span></a>

            <button class="menu-mobile-btn" id="btnMenuMobile" aria-label="Abrir menu">☰</button>

            <ul class="nav-links" id="navLinks">
                <li><a href="servicos.html">Serviços</a></li>
                <li><a href="produtos.html">Produtos</a></li>
                <li><a href="feedback.html">Feedback</a></li>
                <li><a href="contate-nos.html">Contate-nos</a></li>
                <li><a href="orcamento.html" class="btn-orcamento-nav">Orçamento Rápido</a></li>
            </ul>
        </nav>
    </header>

    <!-- 2. CABEÇALHO DA PÁGINA -->
    <main>
        <section class="page-banner">
            <h1>Monte Seu Orçamento Rápido</h1>
            <p>Navegue pelas categorias de Serviços e Produtos, adicione o que precisar ao carrinho e envie tudo formatado direto para o WhatsApp da RefriBELO.</p>
        </section>

        <!-- 3. CATEGORIAS + CARRINHO -->
        <section aria-label="Seleção de serviços e produtos e carrinho de orçamento">
                <div class="orcamento-layout">
                    <!-- Coluna esquerda: categorias transportadas automaticamente -->
                    <div class="orcamento-catalogo">
                    <div class="busca-container">
                        <input
                            type="search"
                            id="buscaOrcamento"
                            class="busca-input"
                            placeholder="Buscar serviço ou produto para o orçamento..."
                            aria-label="Buscar itens do orçamento"
                        >
                        <button type="button" id="limparBuscaOrcamento" class="busca-limpar" aria-label="Limpar busca">✕</button>
                    </div>
                    <div class="abas-tipo" role="tablist" aria-label="Filtrar por categoria">
                        <button type="button" class="aba-btn ativa" data-aba="todos">Todos</button>
                        <button type="button" class="aba-btn" data-aba="servicos">Serviços</button>
                        <button type="button" class="aba-btn" data-aba="produtos">Produtos</button>
                    </div>

                    <div id="blocoServicos" class="grupo-catalogo">
                        <div class="grupo-titulo">
                            <h2>Serviços</h2>
                            <span class="grupo-contador" id="contadorServicos">0 serviços</span>
                        </div>
                        <div id="listaServicosOrcamento" class="catalogo-itens"></div>
                    </div>

                    <div id="blocoProdutos" class="grupo-catalogo">
                        <div class="grupo-titulo">
                            <h2>Produtos</h2>
                            <span class="grupo-contador" id="contadorProdutos">0 produtos</span>
                        </div>
                        <div id="listaProdutosOrcamento" class="catalogo-itens"></div>
                    </div>
                </div>

                <!-- Coluna direita: carrinho de orçamento -->
                <aside class="carrinho-box" aria-label="Carrinho de serviços e produtos selecionados">
                    <h2>Seu Carrinho de Orçamento</h2>
                    <p class="aviso-ficticio">*Valores de referência fictícios para simulação. Sujeito à confirmação de estoque e avaliação técnica no local.</p>

                    <div id="estadoVazio" class="carrinho-vazio">
                        Nenhum serviço ou produto adicionado ainda. Clique em <strong>+ Adicionar</strong> nos itens ao lado.
                    </div>

                    <ul class="lista-carrinho" id="listaCarrinho"></ul>

                    <div class="resumo-total">
                        <span>Total Estimado:</span>
                        <span class="total-valor" id="totalOrcamento">R$ 0,00</span>
                    </div>

                    <div class="dados-cliente">
                        <div class="campo-simples">
                            <label for="nomeSolicitante">Seu nome</label>
                            <input type="text" id="nomeSolicitante" placeholder="Ex.: Arthur Almeida">
                        </div>

                        <div class="campo-simples">
                            <label for="bairroSolicitante">Bairro / Cidade</label>
                            <input type="text" id="bairroSolicitante" placeholder="Ex.: Cohama, São Luís - MA">
                        </div>

                        <div class="campo-simples">
                            <label for="observacoesOrcamento">Observações (opcional)</label>
                            <textarea id="observacoesOrcamento" placeholder="Ex.: aparelho inverter, melhor horário à tarde..."></textarea>
                        </div>
                    </div>

                    <button type="button" class="btn-whatsapp" id="btnEnviarWhatsapp">
                        Enviar orçamento
                    </button>

                    <div id="alertaOrcamento" class="alerta-orcamento" role="alert"></div>
                </aside>
            </div>
        </section>
    </main>

    <!-- 4. RODAPÉ -->
    <footer>
        <div class="footer-grid">
            <div class="footer-col">
                <h4>❄️ RefriBELO</h4>
                <p>Climatização inteligente, instalação e manutenção preventiva com qualidade garantida.</p>
            </div>
            <div class="footer-col">
                <h4>Navegação</h4>
                <ul>
                    <li><a href="index.html">Início</a></li>
                    <li><a href="servicos.html">Serviços</a></li>
                    <li><a href="produtos.html">Produtos</a></li>
                    <li><a href="feedback.html">Feedback de Clientes</a></li>
                    <li><a href="orcamento.html">Orçamento Rápido</a></li>
                    <li><a href="contate-nos.html">Contate-nos</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Atendimento</h4>
                <ul>
                    <li>Segunda a Sexta: 08h às 18h</li>
                    <li>Sábado: 08h às 13h</li>
                    <li>WhatsApp: (98) 99999-9999</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 RefriBELO Refrigeração e Climatização. Todos os direitos reservados.</p>
        </div>
    </footer>

    <!-- Script global (menu mobile, etc.) -->
    <script src="js/script.js"></script>

    <!-- Catálogo compartilhado com servicos.html e produtos.html -->
    <script src="js/catalogo.js"></script>

    <!-- Script para a busca de itens do orçamento -->
    <script src="js/busca.js"></script>

    <!-- Lógica das categorias, carrinho e envio para o WhatsApp -->
    <script>

        // Substitua pelo número real do atendente com DDI (55) + DDD + número, sem espaços ou traços
        const WHATSAPP_ATENDENTE = '5598999999999';

        const carrinho = [];
        const listaServicosOrcamento = document.getElementById('listaServicosOrcamento');
        const listaProdutosOrcamento = document.getElementById('listaProdutosOrcamento');
        const contadorServicos = document.getElementById('contadorServicos');
        const contadorProdutos = document.getElementById('contadorProdutos');
        const blocoServicos = document.getElementById('blocoServicos');
        const blocoProdutos = document.getElementById('blocoProdutos');
        const abasBotoes = document.querySelectorAll('.aba-btn');
        const inputBuscaOrc = document.getElementById('buscaOrcamento');
        const btnLimparOrc = document.getElementById('limparBuscaOrcamento');
        let abaSelecionada = 'todos';

        const listaCarrinho = document.getElementById('listaCarrinho');
        const estadoVazio = document.getElementById('estadoVazio');
        const totalOrcamentoEl = document.getElementById('totalOrcamento');
        const btnEnviarWhatsapp = document.getElementById('btnEnviarWhatsapp');
        const alertaOrcamento = document.getElementById('alertaOrcamento');

        function formatarMoeda(valor) {
            return Number(valor).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            });
        }

        function criarCardCatalogo(item) {
            const article = document.createElement('article');
            article.className = 'item-catalogo';

            const info = document.createElement('div');
            info.className = 'item-info';

            const badge = document.createElement('span');
            badge.className = `badge-tipo ${item.tipo === 'servico' ? 'badge-servico' : 'badge-produto'}`;
            badge.textContent = item.tipo === 'servico' ? 'Serviço' : 'Produto';

            const titulo = document.createElement('h3');
            titulo.textContent = item.nome;

            const resumo = document.createElement('p');
            resumo.textContent = item.resumo;

            const preco = document.createElement('span');
            preco.className = 'preco-estimado';
            preco.textContent = formatarMoeda(item.preco);

            info.appendChild(badge);
            info.appendChild(titulo);
            info.appendChild(resumo);
            info.appendChild(preco);

            const botao = document.createElement('button');
            botao.type = 'button';
            botao.className = 'btn-adicionar';
            botao.textContent = '+ Adicionar';
            botao.addEventListener('click', () => adicionarItem(item));

            article.appendChild(info);
            article.appendChild(botao);

            return article;
        }

        function baterBuscaItem(item, termo) {
    if (!window.BuscaCatalogo) return true;
    const alvo = [
        item.nome,
        item.resumo,
        item.categoriaLabel,
        item.tipo,
        ...(item.destaques || [])
    ].join(' ');
    return window.BuscaCatalogo.bateComBusca(alvo, termo);
}

        function renderizarCatalogoOrcamento() {
            const termo = inputBuscaOrc ? inputBuscaOrc.value : '';
            const servicosBase = (window.CATALOGO_REFRIBELO && CATALOGO_REFRIBELO.servicos) || [];
            const produtosBase = (window.CATALOGO_REFRIBELO && CATALOGO_REFRIBELO.produtos) || [];

            const servicos = servicosBase.filter((srv) => baterBuscaItem(srv, termo));
            const produtos = produtosBase.filter((prd) => baterBuscaItem(prd, termo));

            listaServicosOrcamento.innerHTML = '';
            listaProdutosOrcamento.innerHTML = '';

            if (servicos.length === 0) {
                listaServicosOrcamento.innerHTML = '<p class="aviso-ficticio">Nenhum serviço encontrado para essa busca.</p>';
            } else {
                servicos.forEach((srv) => {
                    listaServicosOrcamento.appendChild(criarCardCatalogo(srv));
                });
            }

            if (produtos.length === 0) {
                listaProdutosOrcamento.innerHTML = '<p class="aviso-ficticio">Nenhum produto encontrado para essa busca.</p>';
            } else {
                produtos.forEach((prd) => {
                    listaProdutosOrcamento.appendChild(criarCardCatalogo(prd));
                });
            }

            contadorServicos.textContent = `${servicos.length} ${servicos.length === 1 ? 'serviço' : 'serviços'}`;
            contadorProdutos.textContent = `${produtos.length} ${produtos.length === 1 ? 'produto' : 'produtos'}`;

            blocoServicos.classList.toggle('oculto', abaSelecionada === 'produtos');
            blocoProdutos.classList.toggle('oculto', abaSelecionada === 'servicos');
        }

        abasBotoes.forEach((botao) => {
            botao.addEventListener('click', () => {
                abaSelecionada = botao.dataset.aba;

                abasBotoes.forEach((btn) => btn.classList.remove('ativa'));
                botao.classList.add('ativa');

                renderizarCatalogoOrcamento();
            });
        });

        if (window.BuscaCatalogo) {
            window.BuscaCatalogo.vincularLimpar(inputBuscaOrc, btnLimparOrc, renderizarCatalogoOrcamento);
        } else if (inputBuscaOrc) {
            inputBuscaOrc.addEventListener('input', renderizarCatalogoOrcamento);
        }

        function adicionarItem(item) {
            const existente = carrinho.find((entry) => entry.id === item.id);

            if (existente) {
                existente.quantidade += 1;
            } else {
                carrinho.push({
                    id: item.id,
                    tipo: item.tipo,
                    nome: item.nome,
                    preco: Number(item.preco),
                    quantidade: 1
                });
            }

            alertaOrcamento.className = 'alerta-orcamento';
            alertaOrcamento.textContent = '';
            renderizarCarrinho();
        }

        function alterarQuantidade(id, delta) {
            const indice = carrinho.findIndex((entry) => entry.id === id);
            if (indice === -1) return;

            carrinho[indice].quantidade += delta;

            if (carrinho[indice].quantidade <= 0) {
                carrinho.splice(indice, 1);
            }

            renderizarCarrinho();
        }

        function removerItem(id) {
            const indice = carrinho.findIndex((entry) => entry.id === id);
            if (indice !== -1) {
                carrinho.splice(indice, 1);
                renderizarCarrinho();
            }
        }

        function calcularTotal() {
            return carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
        }

        function renderizarCarrinho() {
            listaCarrinho.innerHTML = '';

            if (carrinho.length === 0) {
                estadoVazio.style.display = 'block';
                totalOrcamentoEl.textContent = formatarMoeda(0);
                return;
            }

            estadoVazio.style.display = 'none';

            carrinho.forEach((item) => {
                const li = document.createElement('li');
                li.className = 'item-carrinho';

                const subtotal = item.preco * item.quantidade;

                const topo = document.createElement('div');
                topo.className = 'item-carrinho-topo';

                const blocoTitulo = document.createElement('div');

                const titulo = document.createElement('span');
                titulo.className = 'item-carrinho-nome';
                titulo.textContent = item.nome;

                const tipoRotulo = document.createElement('span');
                tipoRotulo.className = 'item-carrinho-tipo';
                tipoRotulo.textContent = item.tipo === 'servico' ? 'Categoria: Serviço' : 'Categoria: Produto';

                blocoTitulo.appendChild(titulo);
                blocoTitulo.appendChild(tipoRotulo);

                const btnRemover = document.createElement('button');
                btnRemover.type = 'button';
                btnRemover.className = 'btn-remover';
                btnRemover.textContent = 'Remover';
                btnRemover.addEventListener('click', () => removerItem(item.id));

                topo.appendChild(blocoTitulo);
                topo.appendChild(btnRemover);

                const base = document.createElement('div');
                base.className = 'item-carrinho-base';

                const controles = document.createElement('div');
                controles.className = 'controles-qtd';

                const btnMenos = document.createElement('button');
                btnMenos.type = 'button';
                btnMenos.className = 'btn-qtd';
                btnMenos.textContent = '-';
                btnMenos.addEventListener('click', () => alterarQuantidade(item.id, -1));

                const qtdTexto = document.createElement('span');
                qtdTexto.textContent = String(item.quantidade);

                const btnMais = document.createElement('button');
                btnMais.type = 'button';
                btnMais.className = 'btn-qtd';
                btnMais.textContent = '+';
                btnMais.addEventListener('click', () => alterarQuantidade(item.id, 1));

                controles.appendChild(btnMenos);
                controles.appendChild(qtdTexto);
                controles.appendChild(btnMais);

                const subtotalEl = document.createElement('span');
                subtotalEl.className = 'subtotal-linha';
                subtotalEl.textContent = formatarMoeda(subtotal);

                base.appendChild(controles);
                base.appendChild(subtotalEl);

                li.appendChild(topo);
                li.appendChild(base);
                listaCarrinho.appendChild(li);
            });

            totalOrcamentoEl.textContent = formatarMoeda(calcularTotal());
        }

        btnEnviarWhatsapp.addEventListener('click', () => {
            if (carrinho.length === 0) {
                alertaOrcamento.textContent = 'Adicione pelo menos um serviço ou produto ao carrinho antes de enviar.';
                alertaOrcamento.className = 'alerta-orcamento erro';
                return;
            }

            const nome = document.getElementById('nomeSolicitante').value.trim();
            const bairro = document.getElementById('bairroSolicitante').value.trim();
            const obs = document.getElementById('observacoesOrcamento').value.trim();

            if (!nome || !bairro) {
                alertaOrcamento.textContent = 'Preencha seu nome e bairro/cidade para identificar o atendimento.';
                alertaOrcamento.className = 'alerta-orcamento erro';
                return;
            }

            alertaOrcamento.className = 'alerta-orcamento';
            alertaOrcamento.textContent = '';

            const servicosEscolhidos = carrinho.filter((i) => i.tipo === 'servico');
            const produtosEscolhidos = carrinho.filter((i) => i.tipo === 'produto');

            let mensagem = `Olá, RefriBELO! Gostaria de solicitar um orçamento:\n\n` +
                `*Cliente:* ${nome}\n` +
                `*Localização:* ${bairro}\n`;

            if (servicosEscolhidos.length > 0) {
                const linhasServicos = servicosEscolhidos.map((item) => {
                    const subtotal = formatarMoeda(item.preco * item.quantidade);
                    return `• ${item.quantidade}x ${item.nome} — ${subtotal}`;
                }).join('\n');
                mensagem += `\n*Serviços selecionados:*\n${linhasServicos}\n`;
            }

            if (produtosEscolhidos.length > 0) {
                const linhasProdutos = produtosEscolhidos.map((item) => {
                    const subtotal = formatarMoeda(item.preco * item.quantidade);
                    return `• ${item.quantidade}x ${item.nome} — ${subtotal}`;
                }).join('\n');
                mensagem += `\n*Produtos selecionados:*\n${linhasProdutos}\n`;
            }

            mensagem += `\n*Total estimado:* ${formatarMoeda(calcularTotal())}`;

            if (obs) {
                mensagem += `\n*Observações:* ${obs}`;
            }

            const urlWhatsapp = `https://wa.me/${WHATSAPP_ATENDENTE}?text=${encodeURIComponent(mensagem)}`;
            window.open(urlWhatsapp, '_blank', 'noopener,noreferrer');
        });

        renderizarCatalogoOrcamento();

        // Se vier de produtos.html?item=ID ou servicos.html?item=ID, já adiciona o item ao carrinho
        const params = new URLSearchParams(window.location.search);
        const itemPreSelecionado = params.get('item');
        if (itemPreSelecionado && window.CATALOGO_REFRIBELO) {
            const todosItens = [
                ...(CATALOGO_REFRIBELO.servicos || []),
                ...(CATALOGO_REFRIBELO.produtos || [])
            ];
            const encontrado = todosItens.find((item) => item.id === itemPreSelecionado);
            if (encontrado) {
                adicionarItem(encontrado);
            }
        }
    </script>
</body>
</html>

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\produtos.html

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Confira os produtos físicos de refrigeração e climatização à venda na RefriBELO: aparelhos Split, insumos, peças e equipamentos comerciais.">
    <title>Produtos | RefriBELO Climatização e Refrigeração</title>

    <!-- Fonte Google Fonts: Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">

    <!-- CSS principal do site -->
    <link rel="stylesheet" href="css/style.css">

    <!-- Estilos específicos para os filtros e cards de produtos desta página -->
    <style>
        .page-banner {
            background: linear-gradient(135deg, var(--cor-secundaria) 0%, #1e3a8a 100%);
            color: var(--cor-branco);
            padding: 4rem 2rem;
            text-align: center;
        }

        .page-banner h1 {
            font-size: 2.3rem;
            margin-bottom: 0.8rem;
        }

        .page-banner p {
            max-width: 680px;
            margin: 0 auto;
            color: #cbd5e1;
            line-height: 1.6;
        }

        .filtros-container {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 2.5rem;
        }

        .filtro-btn {
            background-color: var(--cor-branco);
            color: var(--cor-secundaria);
            border: 1px solid #cbd5e1;
            padding: 0.6rem 1.2rem;
            border-radius: 20px;
            font-family: inherit;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.25s ease;
        }

        .filtro-btn:hover,
        .filtro-btn.ativo {
            background-color: var(--cor-primaria);
            color: var(--cor-branco);
            border-color: var(--cor-primaria);
        }

        .produto-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }

        .produto-card {
            background-color: var(--cor-branco);
            border-radius: var(--raio-borda);
            overflow: hidden;
            box-shadow: var(--sombra-suave);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            transition: transform 0.3s ease;
        }

        .produto-card:hover {
            transform: translateY(-4px);
        }

        .produto-card img {
            width: 100%;
            height: 210px;
            object-fit: cover;
            background-color: #e2e8f0;
        }

        .produto-corpo {
            padding: 1.5rem;
        }

        .badge-categoria {
            display: inline-block;
            background-color: #e0f2fe;
            color: var(--cor-primaria-escura);
            font-size: 0.78rem;
            font-weight: 700;
            padding: 0.25rem 0.7rem;
            border-radius: 999px;
            margin-bottom: 0.7rem;
            text-transform: uppercase;
        }

        .produto-corpo h2 {
            font-size: 1.25rem;
            color: var(--cor-secundaria);
            margin-bottom: 0.55rem;
        }

        .produto-corpo p {
            color: var(--cor-texto-suave);
            font-size: 0.93rem;
            line-height: 1.55;
            margin-bottom: 1rem;
        }

        .especificacoes-lista {
            list-style: none;
            border-top: 1px solid #e2e8f0;
            padding-top: 0.9rem;
            margin-bottom: 1.1rem;
            font-size: 0.88rem;
            color: var(--cor-texto);
        }

        .especificacoes-lista li {
            margin-bottom: 0.4rem;
        }

        .preco-produto {
            font-size: 1.2rem;
            font-weight: 700;
            color: var(--cor-primaria-escura);
        }

        .produto-rodape {
            padding: 0 1.5rem 1.5rem 1.5rem;
        }

        .produto-rodape .btn-primario {
            display: block;
            text-align: center;
        }

        .oculto {
            display: none;
        }
    </style>
</head>
<body>

    <!-- 1. BARRA SUPERIOR -->
    <header>
        <nav class="navbar">
            <a href="index.html" class="logo">❄️ Refri<span>BELO</span></a>

            <button class="menu-mobile-btn" id="btnMenuMobile" aria-label="Abrir menu">☰</button>

            <ul class="nav-links" id="navLinks">
                <li><a href="servicos.html">Serviços</a></li>
                <li><a href="produtos.html">Produtos</a></li>
                <li><a href="feedback.html">Feedback</a></li>
                <li><a href="contate-nos.html">Contate-nos</a></li>
                <li><a href="orcamento.html" class="btn-orcamento-nav">Orçamento Rápido</a></li>
            </ul>
        </nav>
    </header>

    <!-- 2. CABEÇALHO DA PÁGINA -->
    <main>
        <section class="page-banner">
            <h1>Produtos de Refrigeração e Climatização</h1>
            <p>Equipamentos, peças e insumos selecionados para instalação, manutenção e refrigeração residencial e comercial com procedência garantida.</p>
        </section>

        <!-- 3. CATÁLOGO DE PRODUTOS COM FILTRO -->
        <section aria-label="Catálogo de produtos físicos">
            <div class="busca-container">
                <input
                    type="search"
                    id="buscaProdutos"
                    class="busca-input"
                    placeholder="Buscar produto por nome, modelo, gás ou capacidade..."
                    aria-label="Buscar produtos"
                >
                <button type="button" id="limparBuscaProdutos" class="busca-limpar" aria-label="Limpar busca">✕</button>
            </div>
            <div class="filtros-container" role="group" aria-label="Filtrar produtos por categoria">
                <button class="filtro-btn ativo" data-filtro="todos">Todos os Produtos</button>
                <button class="filtro-btn" data-filtro="climatizadores">Ar-Condicionado</button>
                <button class="filtro-btn" data-filtro="insumos">Gás, Tubos e Insumos</button>
                <button class="filtro-btn" data-filtro="comercial">Expositores e Comercial</button>
            </div>

            <div class="produto-grid" id="listaProdutos"></div>
                <!-- Os cards de produtos serão carregados dinamicamente pelo script catalogo.js -->
        </section>
    </main>

    <!-- 4. RODAPÉ -->
    <footer>
        <div class="footer-grid">
            <div class="footer-col">
                <h4>❄️ RefriBELO</h4>
                <p>Climatização inteligente, instalação e manutenção preventiva com qualidade garantida.</p>
            </div>
            <div class="footer-col">
                <h4>Navegação</h4>
                <ul>
                    <li><a href="index.html">Início</a></li>
                    <li><a href="servicos.html">Serviços</a></li>
                    <li><a href="produtos.html">Produtos</a></li>
                    <li><a href="feedback.html">Feedback de Clientes</a></li>
                    <li><a href="orcamento.html">Orçamento Rápido</a></li>
                    <li><a href="contate-nos.html">Contate-nos</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Atendimento</h4>
                <ul>
                    <li>Segunda a Sexta: 08h às 18h</li>
                    <li>Sábado: 08h às 13h</li>
                    <li>WhatsApp: (98) 99999-9999</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 RefriBELO Refrigeração e Climatização. Todos os direitos reservados.</p>
        </div>
    </footer>

    <!-- Script global (menu mobile, etc.) -->
    <script src="js/script.js"></script>

    <!-- Script para o catálogo de produtos -->
    <script src="js/catalogo.js"></script>

    <!-- Script para a busca de produtos -->
    <script src="js/busca.js"></script>

    <!-- Filtro local de categorias da página de produtos -->
    <script>
       
            const listaProdutos = document.getElementById('listaProdutos');
            const produtos = (window.CATALOGO_REFRIBELO && CATALOGO_REFRIBELO.produtos) || [];
            const inputBuscaProd = document.getElementById('buscaProdutos');
            const btnLimparProd = document.getElementById('limparBuscaProdutos');
            let categoriaSelecionada = 'todos';

            listaProdutos.innerHTML = produtos.map((prod) => {
            const specsHtml = (prod.destaques || []).map((item) => `<li>• ${item}</li>`).join('');
            const precoFormatado = Number(prod.preco || 0).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
                });
            const textoBusca = window.BuscaCatalogo.normalizar([
                prod.nome,
                prod.resumo,
                prod.categoriaLabel,
                ...(prod.destaques || [])
                ].join(' '));

            return `
                    <article class="produto-card" data-categoria="${prod.categoria || 'todos'}" data-busca="${textoBusca}">
                        <div>
                            <img src="${prod.imagem || ''}" alt="${prod.alt || prod.nome}">
                            <div class="produto-corpo">
                                <span class="badge-categoria">${prod.categoriaLabel || 'Produto'}</span>
                                <h2>${prod.nome}</h2>
                                <p>${prod.resumo || ''}</p>
                                <ul class="especificacoes-lista">${specsHtml}</ul>
                                <span class="preco-produto">${precoFormatado}</span>
                            </div>
                        </div>
                        <div class="produto-rodape">
                            <a href="orcamento.html?item=${prod.id}" class="btn-primario">${prod.ctaTexto || 'Consultar Disponibilidade'}</a>
                        </div>
                    </article>
                `;
            }).join('');

            function aplicarFiltrosProdutos() {
            const termo = inputBuscaProd ? inputBuscaProd.value : '';
            const cards = document.querySelectorAll('.produto-card');
            let visiveis = 0;

            cards.forEach((card) => {
            const bateCategoria =
                categoriaSelecionada === 'todos' || card.dataset.categoria === categoriaSelecionada;
            const bateTexto = window.BuscaCatalogo.bateComBusca(card.dataset.busca, termo);
            const exibir = bateCategoria && bateTexto;

            card.classList.toggle('oculto', !exibir);
                if (exibir) visiveis++;
                });

                let vazio = document.getElementById('semResultadoProdutos');
                if (!vazio) {
                    vazio = document.createElement('p');
                    vazio.id = 'semResultadoProdutos';
                    vazio.style.textAlign = 'center';
                    vazio.style.gridColumn = '1 / -1';
                    vazio.textContent = 'Nenhum produto encontrado para esse filtro.';
                    listaProdutos.appendChild(vazio);
                }
                vazio.style.display = visiveis === 0 ? 'block' : 'none';
            }

            document.querySelectorAll('.filtro-btn').forEach((botao) => {
                botao.addEventListener('click', () => {
                    categoriaSelecionada = botao.dataset.filtro;
                    document.querySelectorAll('.filtro-btn').forEach((b) => b.classList.remove('ativo'));
                    botao.classList.add('ativo');
                    aplicarFiltrosProdutos();
                });
            });

            window.BuscaCatalogo.vincularLimpar(inputBuscaProd, btnLimparProd, aplicarFiltrosProdutos);
            aplicarFiltrosProdutos();

    </script>

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\README.md

# landing-page-refribelo

---

# C:\Users\miina\OneDrive\Desktop\faculdade\RefriBELOWeb\landing-page-refribelo\servicos.html

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Conheça em detalhes os serviços de instalação, higienização, manutenção e refrigeração comercial da RefriBELO.">
    <title>Serviços | RefriBELO Climatização e Refrigeração</title>

    <!-- Fonte Google Fonts: Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">

    <!-- CSS principal do site -->
    <link rel="stylesheet" href="css/style.css">

    <!-- Estilos específicos para os filtros e cards detalhados desta página -->
    <style>
        .page-banner {
            background: linear-gradient(135deg, var(--cor-secundaria) 0%, #1e3a8a 100%);
            color: var(--cor-branco);
            padding: 4rem 2rem;
            text-align: center;
        }

        .page-banner h1 {
            font-size: 2.3rem;
            margin-bottom: 0.8rem;
        }

        .page-banner p {
            max-width: 680px;
            margin: 0 auto;
            color: #cbd5e1;
            line-height: 1.6;
        }

        .filtros-container {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 2.5rem;
        }

        .filtro-btn {
            background-color: var(--cor-branco);
            color: var(--cor-secundaria);
            border: 1px solid #cbd5e1;
            padding: 0.6rem 1.2rem;
            border-radius: 20px;
            font-family: inherit;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.25s ease;
        }

        .filtro-btn:hover,
        .filtro-btn.ativo {
            background-color: var(--cor-primaria);
            color: var(--cor-branco);
            border-color: var(--cor-primaria);
        }

        .detalhe-servico-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 2rem;
        }

        .detalhe-card {
            background-color: var(--cor-branco);
            border-radius: var(--raio-borda);
            overflow: hidden;
            box-shadow: var(--sombra-suave);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .detalhe-card img {
            width: 100%;
            height: 210px;
            object-fit: cover;
        }

        .detalhe-corpo {
            padding: 1.5rem;
        }

        .badge-categoria {
            display: inline-block;
            background-color: #e0f2fe;
            color: var(--cor-primaria-escura);
            font-size: 0.78rem;
            font-weight: 700;
            padding: 0.25rem 0.7rem;
            border-radius: 999px;
            margin-bottom: 0.7rem;
            text-transform: uppercase;
        }

        .detalhe-corpo h2 {
            font-size: 1.3rem;
            color: var(--cor-secundaria);
            margin-bottom: 0.6rem;
        }

        .detalhe-corpo p {
            color: var(--cor-texto-suave);
            font-size: 0.95rem;
            line-height: 1.6;
            margin-bottom: 1rem;
        }

        .lista-incluso {
            list-style: none;
            border-top: 1px solid #e2e8f0;
            padding-top: 1rem;
            margin-bottom: 1.4rem;
            font-size: 0.9rem;
            color: var(--cor-texto);
        }

        .lista-incluso li {
            margin-bottom: 0.45rem;
        }

        .detalhe-rodape {
            padding: 0 1.5rem 1.5rem 1.5rem;
        }

        .detalhe-rodape .btn-primario {
            display: block;
            text-align: center;
        }

        .oculto {
            display: none;
        }
    </style>
</head>
<body>

    <!-- 1. BARRA SUPERIOR -->
    <header>
        <nav class="navbar">
            <a href="index.html" class="logo">❄️ Refri<span>BELO</span></a>

            <button class="menu-mobile-btn" id="btnMenuMobile" aria-label="Abrir menu">☰</button>

            <ul class="nav-links" id="navLinks">
                <li><a href="servicos.html">Serviços</a></li>
                <li><a href="produtos.html">Produtos</a></li>
                <li><a href="feedback.html">Feedback</a></li>
                <li><a href="https://wa.me/5598999999999?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20RefriBELO%20e%20gostaria%20de%20atendimento." target="_blank" rel="noopener noreferrer">Contate-nos</a></li>
                <li><a href="orcamento.html" class="btn-orcamento-nav">Orçamento Rápido</a></li>
            </ul>
        </nav>
    </header>

    <!-- 2. CABEÇALHO DA PÁGINA -->
    <main>
        <section class="page-banner">
            <h1>Serviços de Refrigeração e Climatização</h1>
            <p>Soluções técnicas completas para residências, comércios e empresas, executadas com foco em eficiência energética, durabilidade e segurança.</p>
        </section>

        <!-- 3. CATÁLOGO DETALHADO COM FILTRO -->
        <section aria-label="Lista detalhada de serviços">
            <div class="busca-container">
                <input 
                type="search" 
                id="buscaServicos" 
                class="busca-input" 
                placeholder="Buscar serviço por nome, tipo ou etapa...">
                <button type="button" id="limparBuscaServicos" class="busca-limpar" aria-label="Limpar busca">✕</button>
            </div>
            <div class="filtros-container" role="group" aria-label="Filtrar serviços por categoria">
                <button class="filtro-btn ativo" data-filtro="todos">Todos os Serviços</button>
                <button class="filtro-btn" data-filtro="residencial">Residencial</button>
                <button class="filtro-btn" data-filtro="manutencao">Higienização e Manutenção</button>
                <button class="filtro-btn" data-filtro="comercial">Comercial</button>
            </div>

            <div class="detalhe-servico-grid" id="listaServicos"></div>
        </section>
    </main>

    <!-- 4. RODAPÉ -->
    <footer>
        <div class="footer-grid">
            <div class="footer-col">
                <h4>❄️ RefriBELO</h4>
                <p>Climatização inteligente, instalação e manutenção preventiva com qualidade garantida.</p>
            </div>
            <div class="footer-col">
                <h4>Navegação</h4>
                <ul>
                    <li><a href="index.html">Início</a></li>
                    <li><a href="servicos.html">Serviços</a></li>
                    <li><a href="feedback.html">Feedback de Clientes</a></li>
                    <li><a href="orcamento.html">Orçamento Rápido</a></li>
                    <li><a href="contate-nos.html">Contate-nos</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Atendimento</h4>
                <ul>
                    <li>Segunda a Sexta: 08h às 18h</li>
                    <li>Sábado: 08h às 13h</li>
                    <li>WhatsApp: (98) 99999-9999</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 RefriBELO Refrigeração e Climatização. Todos os direitos reservados.</p>
        </div>
    </footer>

    <!-- Script global (menu mobile, etc.) -->
    <script src="js/script.js"></script>

    <!-- Script para o catálogo de serviços -->
    <script src="js/catalogo.js"></script>

    <!-- Script para a busca de serviços -->
    <script src="js/busca.js"></script>

    <!-- Filtro local de categorias da página de serviços -->
    <script>
    const listaServicos = document.getElementById('listaServicos');
    const servicos = (window.CATALOGO_REFRIBELO && CATALOGO_REFRIBELO.servicos) || [];
    const inputBuscaServ = document.getElementById('buscaServicos');
    const btnLimparServ = document.getElementById('limparBuscaServicos');
    let categoriaServico = 'todos';

    listaServicos.innerHTML = servicos.map((serv) => {
        const specsHtml = (serv.destaques || []).map((item) => `<li>• ${item}</li>`).join('');
        const precoFormatado = Number(serv.preco || 0).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
        const textoBusca = window.BuscaCatalogo.normalizar([
            serv.nome,
            serv.resumo,
            serv.categoriaLabel,
            ...(serv.destaques || [])
        ].join(' '));

        return `
            <article class="detalhe-card" data-categoria="${serv.categoria || 'todos'}" data-busca="${textoBusca}">
                <div class="detalhe-corpo">
                    <span class="badge-categoria">${serv.categoriaLabel || 'Serviço'}</span>
                    <h2>${serv.nome}</h2>
                    <p>${serv.resumo || ''}</p>
                    <ul class="lista-incluso">${specsHtml}</ul>
                    <strong>${precoFormatado}</strong>
                </div>
                <div class="detalhe-rodape">
                    <a href="orcamento.html?item=${serv.id}" class="btn-primario">${serv.ctaTexto || 'Solicitar Orçamento'}</a>
                </div>
            </article>
        `;
    }).join('');

    function aplicarFiltrosServicos() {
        const termo = inputBuscaServ ? inputBuscaServ.value : '';
        const cards = document.querySelectorAll('.detalhe-card');
        let visiveis = 0;

        cards.forEach((card) => {
            const bateCategoria =
                categoriaServico === 'todos' || card.dataset.categoria === categoriaServico;
            const bateTexto = window.BuscaCatalogo.bateComBusca(card.dataset.busca, termo);
            const exibir = bateCategoria && bateTexto;

            card.classList.toggle('oculto', !exibir);
            if (exibir) visiveis++;
        });

        let vazio = document.getElementById('semResultadoServicos');
        if (!vazio) {
            vazio = document.createElement('p');
            vazio.id = 'semResultadoServicos';
            vazio.style.textAlign = 'center';
            vazio.style.gridColumn = '1 / -1';
            vazio.textContent = 'Nenhum serviço encontrado para esse filtro.';
            listaServicos.appendChild(vazio);
        }
        vazio.style.display = visiveis === 0 ? 'block' : 'none';
    }

    document.querySelectorAll('.filtro-btn').forEach((botao) => {
        botao.addEventListener('click', () => {
            categoriaServico = botao.dataset.filtro;
            document.querySelectorAll('.filtro-btn').forEach((b) => b.classList.remove('ativo'));
            botao.classList.add('ativo');
            aplicarFiltrosServicos();
        });
    });

    window.BuscaCatalogo.vincularLimpar(inputBuscaServ, btnLimparServ, aplicarFiltrosServicos);
    aplicarFiltrosServicos();
</script>

---

