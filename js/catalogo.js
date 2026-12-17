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