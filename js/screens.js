"use strict";

/**
 * HealthCorp — Cadastro das telas da apresentação
 *
 * O app.js utiliza este array para gerar:
 * - menu lateral;
 * - títulos e descrições;
 * - imagens;
 * - funcionalidades;
 * - valor para o cliente;
 * - navegação;
 * - contador e barra de progresso.
 */

const screens = [
    /* ========================================================
       ACESSO
       ======================================================== */

    {
        id: 1,
        slug: "login",

        journey: "acesso",
        section: "Acesso à Plataforma",

        title: "Login",
        shortTitle: "Login",

        module: "Acesso e Segurança",
        menuSubtitle: "Entrada segura na plataforma",

        infoTitle: "Acesso seguro à HealthCorp",

        image: "assets/images/desktop/login.png",

        images: {
            desktop: "assets/images/desktop/login.png",
            tablet: "assets/images/tablet/login.png",
            mobile: "assets/images/mobile/login.png"
        },

        alt:
            "Tela de login da plataforma HealthCorp com campos de usuário e senha",

        description:
            "A tela de login é o ponto de entrada da plataforma. Ela permite que colaboradores, profissionais de saúde e administradores acessem o ambiente conforme seu perfil e suas permissões.",

        features: [
            "Entrada com usuário ou e-mail e senha",
            "Recuperação de senha",
            "Primeiro acesso ou ativação da conta",
            "Solicitação de cadastro profissional",
            "Direcionamento conforme o perfil",
            "Proteção de acesso em conformidade com a LGPD"
        ],

        businessValue:
            "Centraliza o acesso à plataforma, protege as informações dos usuários e garante que cada perfil visualize somente os recursos autorizados.",

        audience: [
            "Colaborador",
            "Profissional de saúde",
            "Administrador"
        ],

        hotspots: []
    },

    /* ========================================================
       JORNADA DO COLABORADOR
       ======================================================== */

    {
        id: 2,
        slug: "dashboard-colaborador",

        journey: "colaborador",
        section: "Jornada do Colaborador",

        title: "Dashboard do Colaborador",
        shortTitle: "Dashboard",

        module: "Dashboard de Saúde",
        menuSubtitle: "Visão geral da jornada de saúde",

        infoTitle: "Saúde e bem-estar em um único painel",

        image:
            "assets/images/desktop/dashboard-colaborador.png",

        images: {
            desktop: "assets/images/desktop/dashboard-colaborador.png",
            tablet: "assets/images/tablet/dashboard-colaborador.png",
            mobile: "assets/images/mobile/dashboard-colaborador.png"
        },

        alt:
            "Dashboard do colaborador com consultas, documentos, campanhas e indicadores de bem-estar",

        description:
            "O dashboard apresenta uma visão consolidada da jornada de saúde do colaborador. A partir desta tela, ele acompanha consultas, documentos, campanhas, notificações e indicadores pessoais.",

        features: [
            "Resumo das próximas consultas",
            "Documentos disponíveis",
            "Campanhas de saúde ativas",
            "Meta de passos",
            "Indicadores de bem-estar",
            "Lembretes e notificações",
            "Acesso rápido à Carteira Digital",
            "Atalhos para agendamento e teleconsulta"
        ],

        businessValue:
            "Reduz a dispersão de informações e oferece ao colaborador uma visão simples e integrada de sua saúde.",

        audience: [
            "Colaborador"
        ],

        hotspots: []
    },

    {
        id: 3,
        slug: "agendamento-colaborador",

        journey: "colaborador",
        section: "Jornada do Colaborador",

        title: "Agendamento de Consulta",
        shortTitle: "Agendamento",

        module: "Agendamento",
        menuSubtitle: "Busca, horários e confirmação",

        infoTitle: "Agendamento completo em três etapas",

        image:
            "assets/images/desktop/agendamento.png",

        images: {
            desktop: "assets/images/desktop/agendamento.png",
            tablet: "assets/images/tablet/agendamento.png",
            mobile: "assets/images/mobile/agendamento.png"
        },

        alt:
            "Tela de agendamento com busca de profissional, seleção de data e confirmação",

        description:
            "A tela conduz o usuário por uma jornada simples: busca do profissional, escolha da data e horário e revisão das informações antes da confirmação.",

        features: [
            "Busca por especialidade, profissional ou clínica",
            "Filtros rápidos por especialidade",
            "Visualização dos profissionais encontrados",
            "Consulta de datas disponíveis",
            "Seleção de horários livres",
            "Revisão dos dados da consulta",
            "Confirmação da consulta",
            "Visualização da agenda do profissional"
        ],

        businessValue:
            "Diminui a dependência de atendimento manual, oferece autonomia e reduz erros na escolha de profissional, data e horário.",

        audience: [
            "Colaborador",
            "Paciente"
        ],

        hotspots: []
    },

    {
        id: 4,
        slug: "telemedicina-profissional",

        journey: "profissional",
        section: "Jornada do Profissional de Saúde",

        title: "Telemedicina",
        shortTitle: "Telemedicina",

        module: "Telemedicina",
        menuSubtitle: "Vídeo, chat e documentos clínicos",

        infoTitle: "Atendimento remoto integrado",

        image:
            "assets/images/desktop/telemedicina.png",

        images: {
            desktop: "assets/images/desktop/telemedicina.png",
            tablet: "assets/images/tablet/telemedicina.png",
            mobile: "assets/images/mobile/telemedicina.png"
        },

        alt:
            "Tela de teleconsulta com vídeo, chat, receita digital e atestado médico",

        description:
            "A tela representa a visão do profissional durante a teleconsulta. O atendimento por vídeo está integrado ao chat, informações do paciente, arquivos compartilhados e emissão de documentos clínicos.",

        features: [
            "Consulta por vídeo em tempo real",
            "Controles de câmera e microfone",
            "Chat entre profissional e paciente",
            "Informações do paciente",
            "Envio e recebimento de arquivos",
            "Emissão de receita digital",
            "Emissão de atestado médico",
            "Assinatura digital",
            "Visualização de documentos"
        ],

        businessValue:
            "Permite realizar o atendimento clínico completo em um único ambiente, reduzindo o uso de ferramentas externas.",

        audience: [
            "Profissional de saúde"
        ],

        observation:
            "Esta imagem apresenta a visão do profissional de saúde.",

        hotspots: []
    },

    {
        id: 5,
        slug: "carteira-digital-colaborador",

        journey: "colaborador",
        section: "Jornada do Colaborador",

        title: "Carteira Digital",
        shortTitle: "Carteira Digital",

        module: "Carteira Digital de Saúde",
        menuSubtitle: "Documentos e compartilhamentos",

        infoTitle: "Documentos de saúde sob controle do usuário",

        image:
            "assets/images/desktop/carteira-digital.png",

        images: {
            desktop: "assets/images/desktop/carteira-digital.png",
            tablet: "assets/images/tablet/carteira-digital.png",
            mobile: "assets/images/mobile/carteira-digital.png"
        },

        alt:
            "Carteira Digital com documentos, compartilhamentos e histórico de acessos",

        description:
            "A Carteira Digital centraliza receitas, atestados, exames, laudos e comprovantes de vacinação.",

        features: [
            "Listagem de documentos de saúde",
            "Busca de documentos",
            "Filtros por categoria, data e profissional",
            "Visualização do documento",
            "Download em PDF",
            "Upload de documentos",
            "Compartilhamento com profissionais",
            "Definição de prazo de acesso",
            "Revogação de compartilhamento",
            "Histórico de acessos"
        ],

        businessValue:
            "Entrega ao colaborador controle sobre seus documentos e compartilhamentos, promovendo segurança e transparência.",

        audience: [
            "Colaborador",
            "Paciente"
        ],

        hotspots: []
    },

    {
        id: 6,
        slug: "campanhas-notificacoes-colaborador",

        journey: "colaborador",
        section: "Jornada do Colaborador",

        title: "Campanhas e Notificações",
        shortTitle: "Campanhas",

        module: "Campanhas e Notificações",
        menuSubtitle: "Prevenção, desafios e comunicados",

        infoTitle: "Engajamento em saúde corporativa",

        image:
            "assets/images/desktop/colaborador/campanhas-notificacoes.png",

        images: {
            desktop:
                "assets/images/desktop/colaborador/campanhas-notificacoes.png",
            tablet:
                "assets/images/tablet/colaborador/campanhas-notificacoes.png",
            mobile:
                "assets/images/mobile/colaborador/campanhas-notificacoes.png"
        },

        alt:
            "Tela de campanhas e notificações do colaborador",

        description:
            "O colaborador acompanha campanhas preventivas, desafios de bem-estar, lembretes, comunicados e atividades relacionadas à sua saúde.",

        features: [
            "Campanhas ativas",
            "Campanhas de vacinação",
            "Desafios de saúde",
            "Indicadores de progresso",
            "Central de notificações",
            "Lembretes de consultas e exames",
            "Histórico de campanhas",
            "Próximas atividades"
        ],

        businessValue:
            "Amplia o engajamento dos colaboradores em ações preventivas e facilita a comunicação corporativa.",

        audience: [
            "Colaborador"
        ],

        hotspots: []
    },

    {
        id: 7,
        slug: "wearables-colaborador",

        journey: "colaborador",
        section: "Jornada do Colaborador",

        title: "Wearables",
        shortTitle: "Wearables",

        module: "Integração com Wearables",
        menuSubtitle: "Dispositivos e indicadores de saúde",

        infoTitle: "Dados de saúde integrados em tempo real",

        image:
            "assets/images/desktop/colaborador/wearables.png",

        images: {
            desktop:
                "assets/images/desktop/colaborador/wearables.png",
            tablet:
                "assets/images/tablet/colaborador/wearables.png",
            mobile:
                "assets/images/mobile/colaborador/wearables.png"
        },

        alt:
            "Tela de gerenciamento dos dispositivos wearables do colaborador",

        description:
            "A tela centraliza dispositivos conectados e dados coletados por relógios e pulseiras inteligentes.",

        features: [
            "Vinculação de dispositivos",
            "Gerenciamento de dispositivos conectados",
            "Sincronização manual e automática",
            "Acompanhamento de bateria",
            "Indicadores de passos",
            "Frequência cardíaca",
            "Acompanhamento do sono",
            "Permissões de compartilhamento",
            "Alertas de saúde",
            "Metas de bem-estar"
        ],

        businessValue:
            "Transforma dados coletados por dispositivos pessoais em informações úteis para prevenção e acompanhamento da saúde.",

        audience: [
            "Colaborador"
        ],

        hotspots: []
    },

    {
        id: 8,
        slug: "assistente-virtual-colaborador",

        journey: "colaborador",
        section: "Jornada do Colaborador",

        title: "Assistente Virtual",
        shortTitle: "Assistente Virtual",

        module: "Assistente Virtual",
        menuSubtitle: "Orientações e atalhos inteligentes",

        infoTitle: "Atendimento inteligente durante toda a jornada",

        image:
            "assets/images/desktop/colaborador/assistente-virtual.png",

        images: {
            desktop:
                "assets/images/desktop/colaborador/assistente-virtual.png",
            tablet:
                "assets/images/tablet/colaborador/assistente-virtual.png",
            mobile:
                "assets/images/mobile/colaborador/assistente-virtual.png"
        },

        alt:
            "Assistente virtual HealthBot auxiliando o colaborador",

        description:
            "O HealthBot orienta o colaborador, responde dúvidas e facilita o acesso às principais funcionalidades da plataforma.",

        features: [
            "Agendamento pelo chat",
            "Consulta de horários disponíveis",
            "Envio de exames",
            "Acesso à Carteira Digital",
            "Consulta de campanhas",
            "Atalho para teleconsulta",
            "Sugestões personalizadas",
            "Lembretes importantes",
            "Resumo da jornada",
            "Encaminhamento para atendimento humano"
        ],

        businessValue:
            "Reduz a dificuldade de navegação, acelera tarefas e oferece suporte imediato ao colaborador.",

        audience: [
            "Colaborador"
        ],

        hotspots: []
    },

    {
        id: 9,
        slug: "seguranca-privacidade-colaborador",

        journey: "colaborador",
        section: "Jornada do Colaborador",

        title: "Segurança e Privacidade",
        shortTitle: "Segurança",

        module: "Segurança e Privacidade",
        menuSubtitle: "Acessos, consentimentos e dispositivos",

        infoTitle: "Controle e transparência sobre os dados pessoais",

        image:
            "assets/images/desktop/colaborador/seguranca-privacidade.png",

        images: {
            desktop:
                "assets/images/desktop/colaborador/seguranca-privacidade.png",
            tablet:
                "assets/images/tablet/colaborador/seguranca-privacidade.png",
            mobile:
                "assets/images/mobile/colaborador/seguranca-privacidade.png"
        },

        alt:
            "Tela de segurança e privacidade da conta do colaborador",

        description:
            "O colaborador controla autenticação, sessões, dispositivos confiáveis, consentimentos e compartilhamentos.",

        features: [
            "Autenticação em duas etapas",
            "Método de verificação",
            "Alteração de senha",
            "Sessões ativas",
            "Histórico de acessos",
            "Dispositivos confiáveis",
            "Preferências de privacidade",
            "Consentimentos LGPD",
            "Compartilhamentos autorizados",
            "Solicitação de exclusão de dados"
        ],

        businessValue:
            "Fortalece a confiança na plataforma ao oferecer transparência e controle sobre o tratamento dos dados pessoais.",

        audience: [
            "Colaborador"
        ],

        hotspots: []
    },

    /* ========================================================
       CADASTRO DO PROFISSIONAL
       ======================================================== */

    {
        id: 10,
        slug: "cadastro-profissional-dados-pessoais",

        journey: "cadastro-profissional",
        section: "Cadastro do Profissional de Saúde",

        title: "Cadastro Profissional — Dados Pessoais",
        shortTitle: "Dados Pessoais",

        module: "Cadastro Profissional",
        menuSubtitle: "Identificação e contato de emergência",

        infoTitle: "Identificação inicial do profissional",

        image:
            "assets/images/desktop/cadastro-profissional/dados-pessoais.png",

        images: {
            desktop:
                "assets/images/desktop/cadastro-profissional/dados-pessoais.png",
            tablet:
                "assets/images/tablet/cadastro-profissional/dados-pessoais.png",
            mobile:
                "assets/images/mobile/cadastro-profissional/dados-pessoais.png"
        },

        alt:
            "Etapa de dados pessoais do cadastro profissional",

        description:
            "O profissional informa seus dados pessoais, meios de contato, identificação e contato de emergência.",

        features: [
            "Nome completo",
            "Data de nascimento",
            "CPF",
            "Gênero",
            "Telefone celular",
            "E-mail",
            "Estado civil",
            "Nacionalidade",
            "Foto do perfil",
            "Contato de emergência"
        ],

        businessValue:
            "Estrutura a identificação do profissional e reúne os dados necessários para comunicação e validação.",

        audience: [
            "Profissional de saúde"
        ],

        hotspots: []
    },

    {
        id: 11,
        slug: "cadastro-profissional-endereco-contato",

        journey: "cadastro-profissional",
        section: "Cadastro do Profissional de Saúde",

        title: "Cadastro Profissional — Endereço e Contato",
        shortTitle: "Endereço e Contato",

        module: "Cadastro Profissional",
        menuSubtitle: "Localização e preferências de comunicação",

        infoTitle: "Informações de endereço e comunicação",

        image:
            "assets/images/desktop/cadastro-profissional/endereco-contato.png",

        images: {
            desktop:
                "assets/images/desktop/cadastro-profissional/endereco-contato.png",
            tablet:
                "assets/images/tablet/cadastro-profissional/endereco-contato.png",
            mobile:
                "assets/images/mobile/cadastro-profissional/endereco-contato.png"
        },

        alt:
            "Etapa de endereço e contato do cadastro profissional",

        description:
            "O profissional informa endereço, contatos profissionais, instituição principal e preferências de comunicação.",

        features: [
            "CEP e endereço",
            "Número e complemento",
            "Bairro, cidade e estado",
            "Telefone fixo",
            "WhatsApp",
            "E-mail profissional",
            "Instituição principal",
            "Notificações por e-mail",
            "Alertas por WhatsApp",
            "Consentimento para comunicações"
        ],

        businessValue:
            "Garante dados atualizados para comunicação, validação institucional e atendimento.",

        audience: [
            "Profissional de saúde"
        ],

        hotspots: []
    },

    {
        id: 12,
        slug: "cadastro-profissional-documentos",

        journey: "cadastro-profissional",
        section: "Cadastro do Profissional de Saúde",

        title: "Cadastro Profissional — Documentos",
        shortTitle: "Documentos Profissionais",

        module: "Cadastro Profissional",
        menuSubtitle: "Credenciais e documentos obrigatórios",

        infoTitle: "Validação das credenciais profissionais",

        image:
            "assets/images/desktop/cadastro-profissional/documentos-profissionais.png",

        images: {
            desktop:
                "assets/images/desktop/cadastro-profissional/documentos-profissionais.png",
            tablet:
                "assets/images/tablet/cadastro-profissional/documentos-profissionais.png",
            mobile:
                "assets/images/mobile/cadastro-profissional/documentos-profissionais.png"
        },

        alt:
            "Etapa de envio de documentos profissionais",

        description:
            "São informadas as credenciais profissionais e enviados os documentos necessários para análise do cadastro.",

        features: [
            "Conselho profissional",
            "Número e UF do registro",
            "Especialidade principal",
            "Especialidades secundárias",
            "Modalidades de atendimento",
            "Cópia do CRM",
            "Diploma",
            "Documento de identidade",
            "Comprovante de residência",
            "Currículo ou Lattes",
            "Situação dos anexos"
        ],

        businessValue:
            "Reduz riscos de credenciamento e permite validar formação e regularidade do profissional.",

        audience: [
            "Profissional de saúde"
        ],

        hotspots: []
    },

    {
        id: 13,
        slug: "cadastro-profissional-revisao",

        journey: "cadastro-profissional",
        section: "Cadastro do Profissional de Saúde",

        title: "Cadastro Profissional — Revisão",
        shortTitle: "Revisão do Cadastro",

        module: "Cadastro Profissional",
        menuSubtitle: "Conferência e consentimentos",

        infoTitle: "Revisão final antes do envio",

        image:
            "assets/images/desktop/cadastro-profissional/revisao-cadastro.png",

        images: {
            desktop:
                "assets/images/desktop/cadastro-profissional/revisao-cadastro.png",
            tablet:
                "assets/images/tablet/cadastro-profissional/revisao-cadastro.png",
            mobile:
                "assets/images/mobile/cadastro-profissional/revisao-cadastro.png"
        },

        alt:
            "Tela de revisão do cadastro profissional",

        description:
            "O profissional confere os dados pessoais, endereço, informações profissionais e documentos anexados.",

        features: [
            "Revisão dos dados pessoais",
            "Revisão do endereço",
            "Revisão das informações profissionais",
            "Conferência dos documentos",
            "Edição de informações",
            "Confirmação da veracidade",
            "Aceite dos termos",
            "Consentimento LGPD",
            "Envio para análise"
        ],

        businessValue:
            "Reduz erros no processo de credenciamento e registra os consentimentos do profissional.",

        audience: [
            "Profissional de saúde"
        ],

        hotspots: []
    },

    {
        id: 14,
        slug: "cadastro-profissional-enviado",

        journey: "cadastro-profissional",
        section: "Cadastro do Profissional de Saúde",

        title: "Cadastro Profissional Enviado",
        shortTitle: "Cadastro Enviado",

        module: "Cadastro Profissional",
        menuSubtitle: "Confirmação e acompanhamento",

        infoTitle: "Cadastro encaminhado para validação",

        image:
            "assets/images/desktop/cadastro-profissional/cadastro-enviado.png",

        images: {
            desktop:
                "assets/images/desktop/cadastro-profissional/cadastro-enviado.png",
            tablet:
                "assets/images/tablet/cadastro-profissional/cadastro-enviado.png",
            mobile:
                "assets/images/mobile/cadastro-profissional/cadastro-enviado.png"
        },

        alt:
            "Confirmação de envio do cadastro profissional",

        description:
            "A plataforma confirma o recebimento do cadastro e apresenta as próximas etapas do processo de análise.",

        features: [
            "Confirmação do recebimento",
            "Validação dos documentos",
            "Análise administrativa",
            "Aprovação e liberação",
            "Prazo médio de análise",
            "Atualizações por e-mail",
            "Acompanhamento do status",
            "Retorno ao login"
        ],

        businessValue:
            "Oferece transparência e reduz dúvidas sobre o andamento do processo de aprovação.",

        audience: [
            "Profissional de saúde"
        ],

        hotspots: []
    },

    /* ========================================================
       BACKOFFICE ADMINISTRATIVO
       ======================================================== */

    {
        id: 15,
        slug: "admin-dashboard",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Dashboard Administrativo",
        shortTitle: "Dashboard Admin",

        module: "Administração",
        menuSubtitle: "Visão executiva da plataforma",

        infoTitle: "Indicadores operacionais e visão geral",

        image:
            "assets/images/desktop/admin/dashboard-administrativo.png",

        images: {
            desktop:
                "assets/images/desktop/admin/dashboard-administrativo.png",
            tablet:
                "assets/images/tablet/admin/dashboard-administrativo.png",
            mobile:
                "assets/images/mobile/admin/dashboard-administrativo.png"
        },

        alt:
            "Dashboard administrativo da plataforma HealthCorp",

        description:
            "O dashboard administrativo apresenta indicadores consolidados da operação, incluindo usuários, profissionais, consultas, documentos, instituições e atividades recentes.",

        features: [
            "Usuários totais",
            "Profissionais ativos",
            "Consultas realizadas",
            "Documentos cadastrados",
            "Instituições ativas",
            "Gráfico de consultas por período",
            "Distribuição de consultas por tipo",
            "Taxa de ocupação",
            "Aprovações pendentes",
            "Atividades recentes",
            "Feed de atividades",
            "Acessos rápidos"
        ],

        businessValue:
            "Oferece aos administradores uma visão executiva da operação e permite identificar rapidamente pendências, tendências e indicadores críticos.",

        audience: [
            "Super Administrador",
            "Administrador"
        ],

        hotspots: []
    },

    {
        id: 16,
        slug: "admin-usuarios",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Gestão de Usuários",
        shortTitle: "Usuários",

        module: "Gestão de Usuários",
        menuSubtitle: "Contas, acessos e convites",

        infoTitle: "Controle centralizado das contas da plataforma",

        image:
            "assets/images/desktop/admin/usuarios.png",

        images: {
            desktop:
                "assets/images/desktop/admin/usuarios.png",
            tablet:
                "assets/images/tablet/admin/usuarios.png",
            mobile:
                "assets/images/mobile/admin/usuarios.png"
        },

        alt:
            "Tela administrativa de gerenciamento de usuários",

        description:
            "Permite gerenciar contas, perfis, instituições vinculadas, status de acesso, convites e ativações dos usuários.",

        features: [
            "Quantidade total de usuários",
            "Usuários ativos",
            "Convites pendentes",
            "Contas bloqueadas",
            "Busca e filtros",
            "Status do primeiro acesso",
            "Redefinição de senha",
            "Importação de usuários",
            "Exportação de relatório",
            "Criação de novos usuários"
        ],

        businessValue:
            "Centraliza o controle de acessos e reduz o esforço operacional para criação, ativação e manutenção das contas.",

        audience: [
            "Super Administrador",
            "Administrador"
        ],

        hotspots: []
    },

    {
        id: 17,
        slug: "admin-colaboradores",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Gestão de Colaboradores",
        shortTitle: "Colaboradores",

        module: "Gestão de Colaboradores",
        menuSubtitle: "Vínculos e jornadas de saúde",

        infoTitle: "Gerenciamento dos colaboradores vinculados",

        image:
            "assets/images/desktop/admin/colaboradores.png",

        images: {
            desktop:
                "assets/images/desktop/admin/colaboradores.png",
            tablet:
                "assets/images/tablet/admin/colaboradores.png",
            mobile:
                "assets/images/mobile/admin/colaboradores.png"
        },

        alt:
            "Tela administrativa de gerenciamento de colaboradores",

        description:
            "A tela reúne colaboradores vinculados às instituições, campanhas, wearables e jornadas de saúde.",

        features: [
            "Colaboradores ativos",
            "Novos cadastros",
            "Pendentes de ativação",
            "Wearables vinculados",
            "Busca e filtros",
            "Importação em lote",
            "Exportação de colaboradores",
            "Vínculos com campanhas",
            "Gestão da Carteira Digital",
            "Solicitações recentes"
        ],

        businessValue:
            "Facilita a administração da população corporativa e o acompanhamento dos vínculos com os serviços da plataforma.",

        audience: [
            "Administrador",
            "Gestor de saúde corporativa"
        ],

        hotspots: []
    },

    {
        id: 18,
        slug: "admin-profissionais",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Gestão de Profissionais",
        shortTitle: "Profissionais",

        module: "Gestão Clínica",
        menuSubtitle: "Cadastros, aprovações e credenciais",

        infoTitle: "Controle dos profissionais de saúde",

        image:
            "assets/images/desktop/admin/profissionais.png",

        images: {
            desktop:
                "assets/images/desktop/admin/profissionais.png",
            tablet:
                "assets/images/tablet/admin/profissionais.png",
            mobile:
                "assets/images/mobile/admin/profissionais.png"
        },

        alt:
            "Tela administrativa de gerenciamento de profissionais de saúde",

        description:
            "Permite acompanhar profissionais cadastrados, aprovações, instituições vinculadas, agenda e validade das credenciais.",

        features: [
            "Profissionais cadastrados",
            "Pendências de aprovação",
            "Profissionais ativos",
            "Instituições vinculadas",
            "Busca e filtros",
            "Status do cadastro",
            "Status da aprovação",
            "Distribuição por especialidade",
            "Documentos e credenciais",
            "Credenciais próximas do vencimento"
        ],

        businessValue:
            "Aumenta a segurança do credenciamento e oferece controle sobre a regularidade e atuação dos profissionais.",

        audience: [
            "Administrador",
            "Administrador clínico"
        ],

        hotspots: []
    },

    {
        id: 19,
        slug: "admin-instituicoes",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Gestão de Instituições",
        shortTitle: "Instituições",

        module: "Gestão Clínica",
        menuSubtitle: "Hospitais, clínicas e laboratórios",

        infoTitle: "Controle das instituições vinculadas",

        image:
            "assets/images/desktop/admin/instituicoes.png",

        images: {
            desktop:
                "assets/images/desktop/admin/instituicoes.png",
            tablet:
                "assets/images/tablet/admin/instituicoes.png",
            mobile:
                "assets/images/mobile/admin/instituicoes.png"
        },

        alt:
            "Tela administrativa de gerenciamento de instituições",

        description:
            "A tela permite administrar hospitais, clínicas, laboratórios, unidades de atendimento e instituições vinculadas à plataforma.",

        features: [
            "Instituições cadastradas",
            "Instituições ativas",
            "Pendências de aprovação",
            "Instituições inativas",
            "Busca por razão social ou CNPJ",
            "Filtros por tipo e localização",
            "Quantidade de unidades",
            "Responsável pela instituição",
            "Cadastro de nova instituição",
            "Exportação da lista"
        ],

        businessValue:
            "Centraliza a rede credenciada e facilita o controle operacional, documental e geográfico das instituições.",

        audience: [
            "Administrador",
            "Administrador clínico"
        ],

        hotspots: []
    },

    {
        id: 20,
        slug: "admin-especialidades",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Gestão de Especialidades",
        shortTitle: "Especialidades",

        module: "Gestão Clínica",
        menuSubtitle: "Áreas clínicas e vínculos profissionais",

        infoTitle: "Organização das especialidades médicas",

        image:
            "assets/images/desktop/admin/especialidades.png",

        images: {
            desktop:
                "assets/images/desktop/admin/especialidades.png",
            tablet:
                "assets/images/tablet/admin/especialidades.png",
            mobile:
                "assets/images/mobile/admin/especialidades.png"
        },

        alt:
            "Tela administrativa de gerenciamento de especialidades médicas",

        description:
            "Permite cadastrar, editar e acompanhar especialidades, áreas clínicas, instituições e profissionais vinculados.",

        features: [
            "Especialidades cadastradas",
            "Especialidades ativas",
            "Profissionais vinculados",
            "Data da última atualização",
            "Busca por especialidade",
            "Filtros por área clínica",
            "Vínculo com instituições",
            "Status ativo ou inativo",
            "Distribuição por área",
            "Cadastro de nova especialidade"
        ],

        businessValue:
            "Padroniza a classificação clínica e melhora a organização dos profissionais e instituições na plataforma.",

        audience: [
            "Administrador",
            "Administrador clínico"
        ],

        hotspots: []
    },

    {
        id: 21,
        slug: "admin-agendamento",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Agendamento Administrativo",
        shortTitle: "Agendamento Admin",

        module: "Agendamento",
        menuSubtitle: "Agendas, confirmações e remarcações",

        infoTitle: "Gestão administrativa das consultas",

        image:
            "assets/images/desktop/admin/agendamento.png",

        images: {
            desktop:
                "assets/images/desktop/admin/agendamento.png",
            tablet:
                "assets/images/tablet/admin/agendamento.png",
            mobile:
                "assets/images/mobile/admin/agendamento.png"
        },

        alt:
            "Tela administrativa de gerenciamento de agendamentos",

        description:
            "A equipe administrativa acompanha consultas agendadas, confirmações, remarcações, cancelamentos e disponibilidade dos profissionais.",

        features: [
            "Consultas do dia",
            "Aguardando confirmação",
            "Solicitações de remarcação",
            "Cancelamentos",
            "Busca por paciente ou protocolo",
            "Filtros por profissional e especialidade",
            "Criação de nova consulta",
            "Exportação",
            "Agenda e disponibilidade",
            "Solicitações pendentes"
        ],

        businessValue:
            "Aumenta o controle da operação de agendas e reduz conflitos, ausências e erros de atendimento.",

        audience: [
            "Administrador",
            "Atendente"
        ],

        hotspots: []
    },

    {
        id: 22,
        slug: "admin-telemedicina",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Telemedicina Administrativa",
        shortTitle: "Telemedicina Admin",

        module: "Telemedicina",
        menuSubtitle: "Salas virtuais e ocorrências",

        infoTitle: "Monitoramento da operação de teleconsultas",

        image:
            "assets/images/desktop/admin/telemedicina.png",

        images: {
            desktop:
                "assets/images/desktop/admin/telemedicina.png",
            tablet:
                "assets/images/tablet/admin/telemedicina.png",
            mobile:
                "assets/images/mobile/admin/telemedicina.png"
        },

        alt:
            "Tela administrativa de gerenciamento de telemedicina",

        description:
            "Permite acompanhar consultas por vídeo, salas virtuais, links de acesso, documentos e ocorrências técnicas.",

        features: [
            "Consultas por vídeo no dia",
            "Consultas em andamento",
            "Consultas finalizadas",
            "Problemas técnicos",
            "Busca e filtros",
            "Envio de link",
            "Entrada na sala",
            "Histórico da consulta",
            "Configurações do provedor de vídeo",
            "Eventos recentes"
        ],

        businessValue:
            "Permite atuar rapidamente em falhas técnicas e monitorar a qualidade da operação de telemedicina.",

        audience: [
            "Administrador",
            "Suporte técnico"
        ],

        hotspots: []
    },

    {
        id: 23,
        slug: "admin-carteira-digital",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Carteira Digital Administrativa",
        shortTitle: "Carteira Admin",

        module: "Carteira Digital",
        menuSubtitle: "Documentos e compartilhamentos",

        infoTitle: "Governança dos documentos de saúde",

        image:
            "assets/images/desktop/admin/carteira-digital.png",

        images: {
            desktop:
                "assets/images/desktop/admin/carteira-digital.png",
            tablet:
                "assets/images/tablet/admin/carteira-digital.png",
            mobile:
                "assets/images/mobile/admin/carteira-digital.png"
        },

        alt:
            "Tela administrativa da Carteira Digital",

        description:
            "A administração acompanha documentos cadastrados, compartilhamentos, acessos, prazos e políticas documentais.",

        features: [
            "Documentos cadastrados",
            "Compartilhamentos ativos",
            "Acessos no dia",
            "Busca de documentos",
            "Filtros por categoria e proprietário",
            "Status do documento",
            "Prazo de compartilhamento",
            "Logs de acesso",
            "Relatórios",
            "Políticas de documentos"
        ],

        businessValue:
            "Fortalece a governança documental, a rastreabilidade dos acessos e o cumprimento das regras de segurança.",

        audience: [
            "Administrador",
            "Auditor"
        ],

        hotspots: []
    },

    {
        id: 24,
        slug: "admin-campanhas-notificacoes",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Campanhas e Notificações Administrativas",
        shortTitle: "Campanhas Admin",

        module: "Engajamento",
        menuSubtitle: "Criação, envio e métricas",

        infoTitle: "Gestão das ações de saúde corporativa",

        image:
            "assets/images/desktop/admin/campanhas-notificacoes.png",

        images: {
            desktop:
                "assets/images/desktop/admin/campanhas-notificacoes.png",
            tablet:
                "assets/images/tablet/admin/campanhas-notificacoes.png",
            mobile:
                "assets/images/mobile/admin/campanhas-notificacoes.png"
        },

        alt:
            "Tela administrativa de campanhas e notificações",

        description:
            "Permite criar campanhas, programar comunicações e acompanhar entrega, abertura e engajamento.",

        features: [
            "Campanhas ativas",
            "Notificações agendadas",
            "Entregas no dia",
            "Taxa de abertura",
            "Gestão de campanhas",
            "Filtros por status e canal",
            "Central de notificações",
            "Templates de mensagem",
            "Disparos automáticos",
            "Taxa de clique"
        ],

        businessValue:
            "Melhora a comunicação com os colaboradores e permite medir a efetividade das ações de saúde.",

        audience: [
            "Administrador",
            "Gestor de campanhas"
        ],

        hotspots: []
    },

    {
        id: 25,
        slug: "admin-wearables",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Wearables Administrativos",
        shortTitle: "Wearables Admin",

        module: "Wearables",
        menuSubtitle: "Dispositivos, vínculos e sincronizações",

        infoTitle: "Gestão dos dispositivos conectados",

        image:
            "assets/images/desktop/admin/wearables.png",

        images: {
            desktop:
                "assets/images/desktop/admin/wearables.png",
            tablet:
                "assets/images/tablet/admin/wearables.png",
            mobile:
                "assets/images/mobile/admin/wearables.png"
        },

        alt:
            "Tela administrativa de gerenciamento de wearables",

        description:
            "A administração acompanha dispositivos conectados, sincronizações, solicitações de vínculo e revogações.",

        features: [
            "Dispositivos conectados",
            "Dispositivos ativos",
            "Falhas de sincronização",
            "Aguardando aprovação",
            "Busca por dispositivo ou colaborador",
            "Filtros por marca e status",
            "Aprovação de vínculos",
            "Revogação de dispositivos",
            "Histórico de sincronização",
            "Configuração da sincronização automática"
        ],

        businessValue:
            "Permite identificar rapidamente falhas de integração e controlar o vínculo dos dispositivos aos colaboradores.",

        audience: [
            "Administrador",
            "Suporte técnico"
        ],

        hotspots: []
    },

    {
        id: 26,
        slug: "admin-seguranca-privacidade",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Segurança e Privacidade Administrativa",
        shortTitle: "Segurança Admin",

        module: "Segurança e Privacidade",
        menuSubtitle: "Políticas, eventos e LGPD",

        infoTitle: "Governança de segurança e conformidade",

        image:
            "assets/images/desktop/admin/seguranca-privacidade.png",

        images: {
            desktop:
                "assets/images/desktop/admin/seguranca-privacidade.png",
            tablet:
                "assets/images/tablet/admin/seguranca-privacidade.png",
            mobile:
                "assets/images/mobile/admin/seguranca-privacidade.png"
        },

        alt:
            "Tela administrativa de segurança e privacidade",

        description:
            "A tela centraliza políticas de segurança, sessões, tentativas bloqueadas, solicitações LGPD e eventos recentes.",

        features: [
            "Usuários com autenticação em dois fatores",
            "Tentativas bloqueadas",
            "Sessões ativas",
            "Solicitações LGPD",
            "Políticas de senha",
            "Tempo máximo de sessão",
            "Criptografia de documentos",
            "Mascaramento de dados",
            "Eventos de segurança",
            "Relatórios de segurança"
        ],

        businessValue:
            "Reduz riscos de segurança e facilita o atendimento das exigências de privacidade e conformidade.",

        audience: [
            "Super Administrador",
            "Administrador de segurança",
            "Auditor"
        ],

        hotspots: []
    },

    {
        id: 27,
        slug: "admin-perfis-permissoes",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Perfis e Permissões",
        shortTitle: "Perfis e Permissões",

        module: "Controle de Acesso",
        menuSubtitle: "Perfis, usuários e permissões",

        infoTitle: "Controle de acesso por perfil",

        image:
            "assets/images/desktop/admin/perfis-permissoes.png",

        images: {
            desktop:
                "assets/images/desktop/admin/perfis-permissoes.png",
            tablet:
                "assets/images/tablet/admin/perfis-permissoes.png",
            mobile:
                "assets/images/mobile/admin/perfis-permissoes.png"
        },

        alt:
            "Tela administrativa de perfis e permissões",

        description:
            "Permite criar perfis, vincular usuários e definir permissões para cada módulo da plataforma.",

        features: [
            "Perfis cadastrados",
            "Permissões ativas",
            "Usuários vinculados",
            "Status dos perfis",
            "Super Administrador",
            "Administrador clínico",
            "Profissional de saúde",
            "Atendente",
            "Colaborador",
            "Auditor",
            "Permissões por módulo"
        ],

        businessValue:
            "Aplica o princípio do menor privilégio e garante que cada usuário acesse somente os recursos necessários.",

        audience: [
            "Super Administrador",
            "Administrador de segurança"
        ],

        hotspots: []
    },

    {
        id: 28,
        slug: "admin-administracao-sistema",

        journey: "admin",
        section: "Backoffice Administrativo",

        title: "Administração do Sistema",
        shortTitle: "Administração",

        module: "Sistema",
        menuSubtitle: "Configurações, contratos e integrações",

        infoTitle: "Gestão técnica e operacional da plataforma",

        image:
            "assets/images/desktop/admin/administracao-sistema.png",

        images: {
            desktop:
                "assets/images/desktop/admin/administracao-sistema.png",
            tablet:
                "assets/images/tablet/admin/administracao-sistema.png",
            mobile:
                "assets/images/mobile/admin/administracao-sistema.png"
        },

        alt:
            "Painel administrativo de configurações do sistema",

        description:
            "O painel reúne indicadores administrativos, contratos, atividades recentes e atalhos para configurações técnicas da plataforma.",

        features: [
            "Usuários totais",
            "Profissionais ativos",
            "Instituições",
            "Planos e contratos ativos",
            "Crescimento de usuários",
            "Atividades administrativas",
            "Configurações gerais",
            "Políticas do sistema",
            "Configuração de notificações",
            "Backup e restauração",
            "Integrações",
            "Manutenção"
        ],

        businessValue:
            "Centraliza a administração técnica do ambiente e permite acompanhar contratos, configurações e integridade da plataforma.",

        audience: [
            "Super Administrador"
        ],

        hotspots: []
    }
];

/**
 * Disponibiliza o array globalmente para o app.js.
 */
window.screens = screens;