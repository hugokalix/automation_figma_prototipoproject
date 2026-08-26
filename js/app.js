"use strict";

/**
 * HealthCorp — Apresentação Interativa
 *
 * Responsabilidades:
 * - troca das telas;
 * - menu lateral;
 * - navegação anterior/próxima;
 * - barra de progresso e contadores;
 * - troca real de imagens por dispositivo;
 * - fallback para desktop quando tablet/mobile não existir;
 * - zoom da imagem principal;
 * - modo tela cheia;
 * - navegação por teclado e swipe;
 * - hotspots;
 * - conclusão e reinício do tour.
 */

(function healthCorpPresentation() {
    const screens = window.screens;

    if (!Array.isArray(screens) || screens.length === 0) {
        console.error(
            "Nenhuma tela foi encontrada. Verifique se screens.js foi carregado antes do app.js."
        );

        return;
    }

    /**
     * ============================================================
     * ESTADO DA APLICAÇÃO
     * ============================================================
     */

    const state = {
        currentScreenIndex: 0,

        currentDevice: "desktop",

        zoom: 100,

        touchStartX: null,

        touchEndX: null
    };

    /**
     * ============================================================
     * CONFIGURAÇÕES
     * ============================================================
     */

    const settings = {
        minZoom: 50,

        maxZoom: 180,

        zoomStep: 10,

        swipeMinimumDistance: 60
    };

    /**
     * ============================================================
     * ELEMENTOS DA INTERFACE
     * ============================================================
     */

    const elements = {
        screenMenu:
            document.querySelector(
                "#screenMenu"
            ),

        navigationDots:
            document.querySelector(
                "#navigationDots"
            ),

        screenImage:
            document.querySelector(
                "#screenImage"
            ),

        screenImageWrapper:
            document.querySelector(
                "#screenImageWrapper"
            ),

        screenLoading:
            document.querySelector(
                "#screenLoading"
            ),

        hotspotLayer:
            document.querySelector(
                "#hotspotLayer"
            ),

        screenTitle:
            document.querySelector(
                "#screenTitle"
            ),

        screenModule:
            document.querySelector(
                "#screenModule"
            ),

        infoTitle:
            document.querySelector(
                "#infoTitle"
            ),

        screenDescription:
            document.querySelector(
                "#screenDescription"
            ),

        featureList:
            document.querySelector(
                "#featureList"
            ),

        screenBusinessValue:
            document.querySelector(
                "#screenBusinessValue"
            ),

        previousButton:
            document.querySelector(
                "#previousButton"
            ),

        nextButton:
            document.querySelector(
                "#nextButton"
            ),

        previousScreenName:
            document.querySelector(
                "#previousScreenName"
            ),

        nextScreenName:
            document.querySelector(
                "#nextScreenName"
            ),

        tourProgress:
            document.querySelector(
                "#tourProgress"
            ),

        currentScreenTop:
            document.querySelector(
                "#currentScreenTop"
            ),

        totalScreensTop:
            document.querySelector(
                "#totalScreensTop"
            ),

        currentScreenInfo:
            document.querySelector(
                "#currentScreenInfo"
            ),

        totalScreensInfo:
            document.querySelector(
                "#totalScreensInfo"
            ),

        currentScreenBottom:
            document.querySelector(
                "#currentScreenBottom"
            ),

        totalScreensBottom:
            document.querySelector(
                "#totalScreensBottom"
            ),

        deviceStage:
            document.querySelector(
                "#deviceStage"
            ),

        deviceFrame:
            document.querySelector(
                "#deviceFrame"
            ),

        deviceButtons:
            document.querySelectorAll(
                ".device-button"
            ),

        currentDeviceLabel:
            document.querySelector(
                "#currentDeviceLabel"
            ),

        zoomOutButton:
            document.querySelector(
                "#zoomOutButton"
            ),

        zoomInButton:
            document.querySelector(
                "#zoomInButton"
            ),

        resetZoomButton:
            document.querySelector(
                "#resetZoomButton"
            ),

        zoomValue:
            document.querySelector(
                "#zoomValue"
            ),

        fullscreenButton:
            document.querySelector(
                "#fullscreenButton"
            ),

        selectedFeature:
            document.querySelector(
                "#selectedFeature"
            ),

        selectedFeatureTitle:
            document.querySelector(
                "#selectedFeatureTitle"
            ),

        selectedFeatureDescription:
            document.querySelector(
                "#selectedFeatureDescription"
            ),

        closeFeatureButton:
            document.querySelector(
                "#closeFeatureButton"
            ),

        completionModal:
            document.querySelector(
                "#completionModal"
            ),

        restartTourButton:
            document.querySelector(
                "#restartTourButton"
            ),

        tourSidebar:
            document.querySelector(
                "#tourSidebar"
            )
    };

    /**
     * ============================================================
     * FUNÇÕES UTILITÁRIAS
     * ============================================================
     */

    /**
     * Escapa textos inseridos através de innerHTML.
     */
    function escapeHTML(value) {
        return String(
            value ?? ""
        ).replace(
            /[&<>"']/g,

            function replaceCharacter(
                character
            ) {
                const entities = {
                    "&": "&amp;",

                    "<": "&lt;",

                    ">": "&gt;",

                    '"': "&quot;",

                    "'": "&#039;"
                };

                return entities[
                    character
                ];
            }
        );
    }

    /**
     * Garante que o índice solicitado
     * esteja dentro do array de telas.
     */
    function normalizeIndex(index) {
        const numericIndex =
            Number(index);

        if (
            !Number.isInteger(
                numericIndex
            )
        ) {
            return 0;
        }

        return Math.min(
            Math.max(
                numericIndex,
                0
            ),

            screens.length - 1
        );
    }

    /**
     * ============================================================
     * RESOLUÇÃO DAS IMAGENS POR DISPOSITIVO
     * ============================================================
     *
     * Exemplo esperado no screens.js:
     *
     * images: {
     *     desktop: "assets/images/desktop/login.png",
     *     tablet: null,
     *     mobile: "assets/images/mobile/login.png"
     * }
     *
     * Ordem de fallback:
     *
     * dispositivo atual
     *      ↓
     * desktop
     *      ↓
     * propriedade antiga image
     */

    function getScreenImagePath(
        screen,

        requestedDevice =
            state.currentDevice
    ) {
        if (!screen) {
            return "";
        }

        const images =
            screen.images || {};

        return (
            images[
                requestedDevice
            ] ||

            images.desktop ||

            screen.image ||

            ""
        );
    }

    /**
     * ============================================================
     * MENU LATERAL
     * ============================================================
     */

    function createScreenMenu() {
        if (
            !elements.screenMenu
        ) {
            return;
        }

        elements.screenMenu.innerHTML =
            screens
                .map(
                    function createMenuItem(
                        screen,

                        index
                    ) {
                        const number =
                            String(
                                index + 1
                            ).padStart(
                                2,

                                "0"
                            );

                        return `
                            <li>
                                <button
                                    type="button"
                                    class="screen-menu-item"
                                    data-screen-index="${index}"
                                    aria-label="Abrir tela ${escapeHTML(
                                        screen.title
                                    )}"
                                >
                                    <span
                                        class="screen-menu-number"
                                    >
                                        ${number}
                                    </span>

                                    <span
                                        class="screen-menu-content"
                                    >
                                        <strong>
                                            ${escapeHTML(
                                                screen.shortTitle ||
                                                screen.title
                                            )}
                                        </strong>

                                        <small>
                                            ${escapeHTML(
                                                screen.menuSubtitle ||
                                                screen.module
                                            )}
                                        </small>
                                    </span>
                                </button>
                            </li>
                        `;
                    }
                )
                .join("");
    }

    /**
     * ============================================================
     * INDICADORES INFERIORES
     * ============================================================
     */

    function createNavigationDots() {
        if (
            !elements.navigationDots
        ) {
            return;
        }

        elements.navigationDots.innerHTML =
            screens
                .map(
                    function createDot(
                        screen,

                        index
                    ) {
                        return `
                            <button
                                type="button"
                                class="navigation-dot"
                                data-screen-index="${index}"
                                aria-label="Ir para a tela ${
                                    index + 1
                                }: ${escapeHTML(
                                    screen.title
                                )}"
                            ></button>
                        `;
                    }
                )
                .join("");
    }

    /**
     * ============================================================
     * CARREGAMENTO DAS IMAGENS
     * ============================================================
     */

    function showImageLoading() {
        if (
            elements.screenLoading
        ) {
            elements.screenLoading
                .style
                .display =
                "flex";
        }

        if (
            elements.screenImageWrapper
        ) {
            elements.screenImageWrapper
                .style
                .opacity =
                "0";
        }
    }

    function hideImageLoading() {
        if (
            elements.screenLoading
        ) {
            elements.screenLoading
                .style
                .display =
                "none";
        }

        if (
            elements.screenImageWrapper
        ) {
            elements.screenImageWrapper
                .style
                .opacity =
                "1";
        }
    }

    /**
     * Cria uma imagem de erro caso o arquivo
     * solicitado não exista.
     */

    function createImageErrorPlaceholder(
        imageSource
    ) {
        const imagePath =
            escapeHTML(
                imageSource
            );

        const svg = `
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1400"
                height="800"
                viewBox="0 0 1400 800"
            >
                <rect
                    width="1400"
                    height="800"
                    fill="#f4f7f9"
                />

                <rect
                    x="250"
                    y="180"
                    width="900"
                    height="440"
                    rx="28"
                    fill="#ffffff"
                    stroke="#d9e2e8"
                    stroke-width="4"
                />

                <text
                    x="700"
                    y="330"
                    text-anchor="middle"
                    font-family="Arial, sans-serif"
                    font-size="52"
                    font-weight="700"
                    fill="#0b5661"
                >
                    Imagem não encontrada
                </text>

                <text
                    x="700"
                    y="410"
                    text-anchor="middle"
                    font-family="Arial, sans-serif"
                    font-size="28"
                    fill="#5b6975"
                >
                    Verifique o nome e o caminho do arquivo:
                </text>

                <text
                    x="700"
                    y="470"
                    text-anchor="middle"
                    font-family="Arial, sans-serif"
                    font-size="25"
                    fill="#1d7c86"
                >
                    ${imagePath}
                </text>
            </svg>
        `;

        return (
            "data:image/svg+xml;charset=UTF-8," +
            encodeURIComponent(
                svg
            )
        );
    }

    /**
     * Carrega a imagem da tela atual
     * de acordo com o dispositivo selecionado.
     */

    function loadScreenImage(
        screen
    ) {
        if (
            !elements.screenImage
        ) {
            return;
        }

        const imageSource =
            getScreenImagePath(
                screen
            );

        /**
         * Nenhuma imagem configurada.
         */

        if (
            !imageSource
        ) {
            console.error(
                `Nenhuma imagem foi configurada para a tela: ${screen.title}`
            );

            elements.screenImage.onerror =
                null;

            elements.screenImage.src =
                createImageErrorPlaceholder(
                    "Nenhuma imagem configurada"
                );

            hideImageLoading();

            return;
        }

        showImageLoading();

        let loadingFinished =
            false;

        function completeLoading() {
            if (
                loadingFinished
            ) {
                return;
            }

            loadingFinished =
                true;

            hideImageLoading();
        }

        /**
         * Imagem carregada corretamente.
         */

        elements.screenImage.onload =
            function handleImageLoad() {
                completeLoading();
            };

        /**
         * Erro ao carregar imagem.
         */

        elements.screenImage.onerror =
            function handleImageError() {
                console.error(
                    `Não foi possível carregar a imagem: ${imageSource}`
                );

                elements.screenImage.onerror =
                    null;

                elements.screenImage.src =
                    createImageErrorPlaceholder(
                        imageSource
                    );

                completeLoading();
            };

        /**
         * Texto alternativo.
         */

        elements.screenImage.alt =
            screen.alt ||
            `Tela ${screen.title}`;

        /**
         * Informações úteis também ficam
         * disponíveis no próprio elemento HTML.
         */

        elements.screenImage
            .dataset
            .device =
            state.currentDevice;

        elements.screenImage
            .dataset
            .source =
            imageSource;

        /**
         * Aqui acontece efetivamente
         * a troca da imagem.
         */

        elements.screenImage.src =
            imageSource;

        /**
         * Imagens em cache podem já
         * estar completamente carregadas.
         */

        if (
            elements.screenImage
                .complete
        ) {
            window
                .requestAnimationFrame(
                    function verifyCachedImage() {
                        if (
                            elements
                                .screenImage
                                .naturalWidth >
                            0
                        ) {
                            completeLoading();
                        }
                    }
                );
        }
    }

    /**
     * ============================================================
     * FUNCIONALIDADES
     * ============================================================
     */

    function renderFeatures(
        features
    ) {
        if (
            !elements.featureList
        ) {
            return;
        }

        const validFeatures =
            Array.isArray(
                features
            )
                ? features
                : [];

        elements.featureList.innerHTML =
            validFeatures
                .map(
                    function createFeature(
                        feature
                    ) {
                        return `
                            <li>
                                <span
                                    class="feature-check"
                                    aria-hidden="true"
                                >
                                    ✓
                                </span>

                                <span>
                                    ${escapeHTML(
                                        feature
                                    )}
                                </span>
                            </li>
                        `;
                    }
                )
                .join("");
    }

    /**
     * ============================================================
     * NAVEGAÇÃO ANTERIOR / PRÓXIMA
     * ============================================================
     */

    function updateNavigationButtons() {
        const currentIndex =
            state.currentScreenIndex;

        const isFirstScreen =
            currentIndex === 0;

        const isLastScreen =
            currentIndex ===
            screens.length - 1;

        const previousScreen =
            screens[
                currentIndex - 1
            ] || null;

        const nextScreen =
            screens[
                currentIndex + 1
            ] || null;

        if (
            elements.previousButton
        ) {
            elements.previousButton.disabled =
                isFirstScreen;

            elements.previousButton
                .classList
                .toggle(
                    "disabled",

                    isFirstScreen
                );
        }

        if (
            elements.previousScreenName
        ) {
            elements.previousScreenName
                .textContent =
                previousScreen?.shortTitle ||

                previousScreen?.title ||

                "Início";
        }

        if (
            elements.nextButton
        ) {
            elements.nextButton
                .classList
                .toggle(
                    "is-finish",

                    isLastScreen
                );

            const nextSmall =
                elements.nextButton
                    .querySelector(
                        "small"
                    );

            if (
                nextSmall
            ) {
                nextSmall.textContent =
                    isLastScreen
                        ? "Finalizar"
                        : "Próxima tela";
            }
        }

        if (
            elements.nextScreenName
        ) {
            elements.nextScreenName
                .textContent =
                isLastScreen

                    ? "Concluir apresentação"

                    : nextScreen?.shortTitle ||

                      nextScreen?.title ||

                      "Próxima";
        }
    }

    /**
     * ============================================================
     * BARRA DE PROGRESSO
     * ============================================================
     */

    function updateProgress() {
        const progress =
            (
                (
                    state
                        .currentScreenIndex +
                    1
                ) /
                screens.length
            ) *
            100;

        if (
            !elements.tourProgress
        ) {
            return;
        }

        elements.tourProgress
            .style
            .width =
            `${progress}%`;

        const progressContainer =
            elements.tourProgress
                .parentElement;

        if (
            progressContainer
        ) {
            progressContainer
                .setAttribute(
                    "aria-valuenow",

                    String(
                        Math.round(
                            progress
                        )
                    )
                );
        }
    }

    /**
     * ============================================================
     * CONTADORES
     * ============================================================
     */

    function updateCounters() {
        const current =
            String(
                state
                    .currentScreenIndex +
                1
            );

        const total =
            String(
                screens.length
            );

        const currentElements = [
            elements.currentScreenTop,

            elements.currentScreenInfo,

            elements.currentScreenBottom
        ];

        const totalElements = [
            elements.totalScreensTop,

            elements.totalScreensInfo,

            elements.totalScreensBottom
        ];

        currentElements.forEach(
            function updateCurrent(
                element
            ) {
                if (
                    element
                ) {
                    element.textContent =
                        current;
                }
            }
        );

        totalElements.forEach(
            function updateTotal(
                element
            ) {
                if (
                    element
                ) {
                    element.textContent =
                        total;
                }
            }
        );
    }

    /**
     * ============================================================
     * ITEM ATIVO
     * ============================================================
     */

    function updateActiveNavigation() {
        const menuItems =
            document
                .querySelectorAll(
                    ".screen-menu-item"
                );

        const dots =
            document
                .querySelectorAll(
                    ".navigation-dot"
                );

        menuItems.forEach(
            function updateMenuItem(
                item
            ) {
                const itemIndex =
                    Number(
                        item
                            .dataset
                            .screenIndex
                    );

                const isActive =
                    itemIndex ===
                    state
                        .currentScreenIndex;

                item.classList
                    .toggle(
                        "active",

                        isActive
                    );

                if (
                    isActive
                ) {
                    item.setAttribute(
                        "aria-current",

                        "step"
                    );
                } else {
                    item.removeAttribute(
                        "aria-current"
                    );
                }
            }
        );

        dots.forEach(
            function updateDot(
                dot
            ) {
                const dotIndex =
                    Number(
                        dot
                            .dataset
                            .screenIndex
                    );

                const isActive =
                    dotIndex ===
                    state
                        .currentScreenIndex;

                dot.classList
                    .toggle(
                        "active",

                        isActive
                    );

                dot.setAttribute(
                    "aria-current",

                    isActive
                        ? "step"
                        : "false"
                );
            }
        );
    }

    /**
     * ============================================================
     * HOTSPOTS
     * ============================================================
     */

    function closeSelectedFeature() {
        if (
            !elements.selectedFeature
        ) {
            return;
        }

        elements.selectedFeature
            .hidden =
            true;

        if (
            elements.selectedFeatureTitle
        ) {
            elements.selectedFeatureTitle
                .textContent =
                "";
        }

        if (
            elements
                .selectedFeatureDescription
        ) {
            elements
                .selectedFeatureDescription
                .textContent =
                "";
        }
    }

    function showSelectedFeature(
        hotspot
    ) {
        if (
            !hotspot ||

            !elements.selectedFeature ||

            !elements
                .selectedFeatureTitle ||

            !elements
                .selectedFeatureDescription
        ) {
            return;
        }

        elements
            .selectedFeatureTitle
            .textContent =
            hotspot.title ||
            "Funcionalidade";

        elements
            .selectedFeatureDescription
            .textContent =
            hotspot.description ||
            "";

        elements
            .selectedFeature
            .hidden =
            false;

        elements
            .selectedFeature
            .scrollIntoView({
                behavior:
                    "smooth",

                block:
                    "nearest"
            });
    }

    function renderHotspots(
        hotspots
    ) {
        if (
            !elements.hotspotLayer
        ) {
            return;
        }

        elements.hotspotLayer
            .innerHTML =
            "";

        if (
            !Array.isArray(
                hotspots
            )
        ) {
            return;
        }

        hotspots.forEach(
            function createHotspot(
                hotspot,

                hotspotIndex
            ) {
                const button =
                    document
                        .createElement(
                            "button"
                        );

                button.type =
                    "button";

                button.className =
                    "hotspot-button";

                button.dataset
                    .hotspotIndex =
                    String(
                        hotspotIndex
                    );

                button.style.left =
                    `${
                        Number(
                            hotspot.x
                        ) || 0
                    }%`;

                button.style.top =
                    `${
                        Number(
                            hotspot.y
                        ) || 0
                    }%`;

                button.setAttribute(
                    "aria-label",

                    hotspot.title ||

                    `Funcionalidade ${
                        hotspotIndex +
                        1
                    }`
                );

                button.innerHTML =
                    `
                        <span>
                            ${
                                hotspotIndex +
                                1
                            }
                        </span>
                    `;

                button.addEventListener(
                    "click",

                    function handleHotspotClick() {
                        showSelectedFeature(
                            hotspot
                        );
                    }
                );

                elements
                    .hotspotLayer
                    .appendChild(
                        button
                    );
            }
        );
    }

    /**
     * ============================================================
     * MENU OFFCANVAS
     * ============================================================
     */

    function closeMobileSidebar() {
        if (
            window.innerWidth >=
                992 ||

            !elements.tourSidebar ||

            typeof window.bootstrap ===
                "undefined"
        ) {
            return;
        }

        const offcanvas =
            window.bootstrap
                .Offcanvas
                .getInstance(
                    elements
                        .tourSidebar
                );

        if (
            offcanvas
        ) {
            offcanvas.hide();
        }
    }

    /**
     * ============================================================
     * URL / HASH
     * ============================================================
     */

    function updateURL(
        screen
    ) {
        if (
            !screen.slug
        ) {
            return;
        }

        const newURL =
            `${window.location.pathname}` +

            `${window.location.search}` +

            `#${screen.slug}`;

        window.history
            .replaceState(
                null,

                "",

                newURL
            );
    }

    /**
     * ============================================================
     * EXIBIÇÃO DE TELAS
     * ============================================================
     */

    function goToScreen(
        requestedIndex,

        options = {}
    ) {
        const {
            updateHash = true,

            closeSidebar = true
        } = options;

        const index =
            normalizeIndex(
                requestedIndex
            );

        const screen =
            screens[index];

        state.currentScreenIndex =
            index;

        closeSelectedFeature();

        resetZoom();

        if (
            elements.screenTitle
        ) {
            elements.screenTitle
                .textContent =
                screen.title;
        }

        if (
            elements.screenModule
        ) {
            elements.screenModule
                .textContent =
                screen.module;
        }

        if (
            elements.infoTitle
        ) {
            elements.infoTitle
                .textContent =
                screen.infoTitle ||

                screen.title;
        }

        if (
            elements.screenDescription
        ) {
            elements
                .screenDescription
                .textContent =
                screen.description ||
                "";
        }

        if (
            elements.screenBusinessValue
        ) {
            elements
                .screenBusinessValue
                .textContent =
                screen.businessValue ||
                "";
        }

        renderFeatures(
            screen.features
        );

        renderHotspots(
            screen.hotspots
        );

        /**
         * A imagem usada aqui depende agora
         * de state.currentDevice.
         */

        loadScreenImage(
            screen
        );

        updateCounters();

        updateProgress();

        updateNavigationButtons();

        updateActiveNavigation();

        document.title =
            `${screen.title} | HealthCorp Tour`;

        if (
            updateHash
        ) {
            updateURL(
                screen
            );
        }

        if (
            closeSidebar
        ) {
            closeMobileSidebar();
        }
    }

    /**
     * ============================================================
     * PRÓXIMA / ANTERIOR
     * ============================================================
     */

    function nextScreen() {
        const isLastScreen =
            state
                .currentScreenIndex ===
            screens.length - 1;

        if (
            isLastScreen
        ) {
            showCompletionModal();

            return;
        }

        goToScreen(
            state
                .currentScreenIndex +
            1
        );
    }

    function previousScreen() {
        if (
            state
                .currentScreenIndex ===
            0
        ) {
            return;
        }

        goToScreen(
            state
                .currentScreenIndex -
            1
        );
    }

    /**
     * ============================================================
     * MODAL DE CONCLUSÃO
     * ============================================================
     */

    function showCompletionModal() {
        if (
            !elements.completionModal
        ) {
            window.alert(
                "Apresentação concluída!"
            );

            return;
        }

        if (
            typeof window.bootstrap !==
                "undefined" &&

            window.bootstrap.Modal
        ) {
            const modal =
                window.bootstrap
                    .Modal
                    .getOrCreateInstance(
                        elements
                            .completionModal
                    );

            modal.show();

            return;
        }

        window.alert(
            "Apresentação concluída!"
        );
    }

    /**
     * ============================================================
     * REINICIAR TOUR
     * ============================================================
     */

    function restartTour() {
        if (
            elements.completionModal &&

            typeof window.bootstrap !==
                "undefined" &&

            window.bootstrap.Modal
        ) {
            const modal =
                window.bootstrap
                    .Modal
                    .getInstance(
                        elements
                            .completionModal
                    );

            if (
                modal
            ) {
                modal.hide();
            }
        }

        state.currentScreenIndex =
            0;

        setDevice(
            "desktop"
        );

        goToScreen(
            0
        );
    }

    /**
     * ============================================================
     * ZOOM DA IMAGEM PRINCIPAL
     * ============================================================
     */

    function applyZoom() {
        state.zoom =
            Math.min(
                Math.max(
                    state.zoom,

                    settings.minZoom
                ),

                settings.maxZoom
            );

        if (
            elements.screenImageWrapper
        ) {
            elements
                .screenImageWrapper
                .style
                .transform =
                `scale(${
                    state.zoom /
                    100
                })`;

            elements
                .screenImageWrapper
                .style
                .transformOrigin =
                "top center";
        }

        if (
            elements.zoomValue
        ) {
            elements.zoomValue
                .textContent =
                `${state.zoom}%`;
        }

        if (
            elements.zoomOutButton
        ) {
            elements.zoomOutButton
                .disabled =
                state.zoom <=
                settings.minZoom;
        }

        if (
            elements.zoomInButton
        ) {
            elements.zoomInButton
                .disabled =
                state.zoom >=
                settings.maxZoom;
        }
    }

    function setZoom(
        newZoom
    ) {
        state.zoom =
            Number(
                newZoom
            );

        applyZoom();
    }

    function resetZoom() {
        setZoom(
            100
        );

        if (
            elements.deviceStage
        ) {
            elements
                .deviceStage
                .scrollTop =
                0;

            elements
                .deviceStage
                .scrollLeft =
                0;
        }
    }

    /**
     * ============================================================
     * DESKTOP / TABLET / MOBILE
     * ============================================================
     *
     * Esta é uma das principais mudanças desta versão.
     *
     * Antes:
     * apenas alterava a largura da moldura.
     *
     * Agora:
     * 1. altera a moldura;
     * 2. altera state.currentDevice;
     * 3. procura a imagem correspondente;
     * 4. recarrega a tela atual.
     */

    function setDevice(
        requestedDevice
    ) {
        const validDevices = [
            "desktop",

            "tablet",

            "mobile"
        ];

        const device =
            validDevices.includes(
                requestedDevice
            )

                ? requestedDevice

                : "desktop";

        state.currentDevice =
            device;

        const labels = {
            desktop:
                "Desktop",

            tablet:
                "Tablet",

            mobile:
                "Celular"
        };

        const frameWidths = {
            desktop:
                "100%",

            tablet:
                "820px",

            mobile:
                "390px"
        };

        /**
         * Classe do palco.
         */

        if (
            elements.deviceStage
        ) {
            elements
                .deviceStage
                .classList
                .remove(
                    "device-desktop",

                    "device-tablet",

                    "device-mobile"
                );

            elements
                .deviceStage
                .classList
                .add(
                    `device-${device}`
                );

            elements
                .deviceStage
                .dataset
                .device =
                device;
        }

        /**
         * Largura da moldura.
         */

        if (
            elements.deviceFrame
        ) {
            elements
                .deviceFrame
                .style
                .width =
                frameWidths[
                    device
                ];

            elements
                .deviceFrame
                .style
                .maxWidth =
                "100%";

            elements
                .deviceFrame
                .style
                .marginInline =
                "auto";
        }

        /**
         * Atualiza o botão ativo.
         */

        elements.deviceButtons
            .forEach(
                function updateDeviceButton(
                    button
                ) {
                    const isActive =
                        button
                            .dataset
                            .device ===
                        device;

                    button
                        .classList
                        .toggle(
                            "active",

                            isActive
                        );

                    button.setAttribute(
                        "aria-pressed",

                        String(
                            isActive
                        )
                    );
                }
            );

        /**
         * Atualiza o texto
         * Desktop / Tablet / Celular.
         */

        if (
            elements.currentDeviceLabel
        ) {
            elements
                .currentDeviceLabel
                .textContent =
                labels[
                    device
                ];
        }

        /**
         * Reseta o zoom para evitar que
         * o zoom anterior seja mantido.
         */

        resetZoom();

        /**
         * ------------------------------------------------------------
         * NOVO
         * ------------------------------------------------------------
         *
         * Obtém a tela que está atualmente aberta
         * e recarrega sua imagem para o dispositivo
         * selecionado.
         */

        const currentScreen =
            screens[
                state
                    .currentScreenIndex
            ];

        if (
            currentScreen
        ) {
            loadScreenImage(
                currentScreen
            );
        }
    }

    /**
     * ============================================================
     * TELA CHEIA
     * ============================================================
     */

    async function toggleFullscreen() {
        try {
            if (
                !document.fullscreenElement
            ) {
                await document
                    .documentElement
                    .requestFullscreen();
            } else {
                await document
                    .exitFullscreen();
            }
        } catch (
            error
        ) {
            console.error(
                "Não foi possível alterar o modo tela cheia.",

                error
            );
        }
    }

    function updateFullscreenButton() {
        if (
            !elements.fullscreenButton
        ) {
            return;
        }

        const isFullscreen =
            Boolean(
                document
                    .fullscreenElement
            );

        elements
            .fullscreenButton
            .classList
            .toggle(
                "active",

                isFullscreen
            );

        elements
            .fullscreenButton
            .title =
            isFullscreen

                ? "Sair da tela cheia"

                : "Abrir apresentação em tela cheia";

        const text =
            elements
                .fullscreenButton
                .querySelector(
                    "span:last-child"
                );

        if (
            text &&

            text
                .textContent
                .trim() !==
                "⛶"
        ) {
            text.textContent =
                isFullscreen
                    ? "Sair"
                    : "Apresentar";
        }
    }

    /**
     * ============================================================
     * TECLADO
     * ============================================================
     */

    function isTypingElement(
        element
    ) {
        if (
            !element
        ) {
            return false;
        }

        const tagName =
            element
                .tagName
                ?.toLowerCase();

        return (
            tagName ===
                "input" ||

            tagName ===
                "textarea" ||

            tagName ===
                "select" ||

            element
                .isContentEditable
        );
    }

    function handleKeyboardNavigation(
        event
    ) {
        if (
            isTypingElement(
                document
                    .activeElement
            )
        ) {
            return;
        }

        switch (
            event.key
        ) {
            case "ArrowRight":

            case "PageDown":
                event.preventDefault();

                nextScreen();

                break;

            case "ArrowLeft":

            case "PageUp":
                event.preventDefault();

                previousScreen();

                break;

            case "Home":
                event.preventDefault();

                goToScreen(
                    0
                );

                break;

            case "End":
                event.preventDefault();

                goToScreen(
                    screens.length -
                    1
                );

                break;

            case "+":

            case "=":
                event.preventDefault();

                setZoom(
                    state.zoom +
                    settings.zoomStep
                );

                break;

            case "-":

            case "_":
                event.preventDefault();

                setZoom(
                    state.zoom -
                    settings.zoomStep
                );

                break;

            case "0":
                event.preventDefault();

                resetZoom();

                break;

            case "f":

            case "F":
                event.preventDefault();

                toggleFullscreen();

                break;

            default:
                break;
        }
    }

    /**
     * ============================================================
     * SWIPE MOBILE
     * ============================================================
     */

    function handleTouchStart(
        event
    ) {
        state.touchStartX =
            event
                .changedTouches[
                    0
                ]
                ?.screenX ??

            null;
    }

    function handleTouchEnd(
        event
    ) {
        state.touchEndX =
            event
                .changedTouches[
                    0
                ]
                ?.screenX ??

            null;

        if (
            state.touchStartX ===
                null ||

            state.touchEndX ===
                null
        ) {
            return;
        }

        const difference =
            state.touchEndX -
            state.touchStartX;

        if (
            Math.abs(
                difference
            ) <
            settings
                .swipeMinimumDistance
        ) {
            state.touchStartX =
                null;

            state.touchEndX =
                null;

            return;
        }

        if (
            difference <
            0
        ) {
            nextScreen();
        } else {
            previousScreen();
        }

        state.touchStartX =
            null;

        state.touchEndX =
            null;
    }

    /**
     * ============================================================
     * HASH DA URL
     * ============================================================
     */

    function getScreenIndexFromHash() {
        const slug =
            window
                .location
                .hash
                .replace(
                    "#",

                    ""
                )
                .trim();

        if (
            !slug
        ) {
            return 0;
        }

        const index =
            screens.findIndex(
                function findScreen(
                    screen
                ) {
                    return (
                        screen.slug ===
                        slug
                    );
                }
            );

        return index >=
            0

            ? index

            : 0;
    }

    /**
     * ============================================================
     * PRÉ-CARREGAMENTO
     * ============================================================
     *
     * Pré-carrega:
     * - screen.image;
     * - images.desktop;
     * - images.tablet;
     * - images.mobile.
     *
     * O Set evita carregar caminhos duplicados.
     */

    function preloadImages() {
        const sources =
            new Set();

        screens.forEach(
            function collectScreenImages(
                screen
            ) {
                /**
                 * Compatibilidade
                 * com estrutura antiga.
                 */

                if (
                    screen.image
                ) {
                    sources.add(
                        screen.image
                    );
                }

                /**
                 * Nova estrutura
                 * desktop/tablet/mobile.
                 */

                if (
                    screen.images
                ) {
                    Object
                        .values(
                            screen.images
                        )
                        .forEach(
                            function collectImageSource(
                                source
                            ) {
                                if (
                                    source
                                ) {
                                    sources.add(
                                        source
                                    );
                                }
                            }
                        );
                }
            }
        );

        sources.forEach(
            function preloadImage(
                source
            ) {
                const image =
                    new Image();

                image.src =
                    source;
            }
        );
    }

    /**
     * ============================================================
     * EVENTOS
     * ============================================================
     */

    function bindEvents() {
        /**
         * Anterior.
         */

        elements
            .previousButton
            ?.addEventListener(
                "click",

                previousScreen
            );

        /**
         * Próximo.
         */

        elements
            .nextButton
            ?.addEventListener(
                "click",

                nextScreen
            );

        /**
         * Menu lateral.
         */

        elements
            .screenMenu
            ?.addEventListener(
                "click",

                function handleMenuClick(
                    event
                ) {
                    const button =
                        event.target
                            .closest(
                                "[data-screen-index]"
                            );

                    if (
                        !button
                    ) {
                        return;
                    }

                    goToScreen(
                        Number(
                            button
                                .dataset
                                .screenIndex
                        )
                    );
                }
            );

        /**
         * Pontos inferiores.
         */

        elements
            .navigationDots
            ?.addEventListener(
                "click",

                function handleDotClick(
                    event
                ) {
                    const dot =
                        event.target
                            .closest(
                                "[data-screen-index]"
                            );

                    if (
                        !dot
                    ) {
                        return;
                    }

                    goToScreen(
                        Number(
                            dot
                                .dataset
                                .screenIndex
                        )
                    );
                }
            );

        /**
         * Desktop / Tablet / Mobile.
         */

        elements
            .deviceButtons
            .forEach(
                function registerDeviceButton(
                    button
                ) {
                    button.addEventListener(
                        "click",

                        function handleDeviceClick() {
                            setDevice(
                                button
                                    .dataset
                                    .device
                            );
                        }
                    );
                }
            );

        /**
         * Zoom menor.
         */

        elements
            .zoomOutButton
            ?.addEventListener(
                "click",

                function decreaseZoom() {
                    setZoom(
                        state.zoom -
                        settings.zoomStep
                    );
                }
            );

        /**
         * Zoom maior.
         */

        elements
            .zoomInButton
            ?.addEventListener(
                "click",

                function increaseZoom() {
                    setZoom(
                        state.zoom +
                        settings.zoomStep
                    );
                }
            );

        /**
         * Reset zoom.
         */

        elements
            .resetZoomButton
            ?.addEventListener(
                "click",

                resetZoom
            );

        /**
         * Tela cheia.
         */

        elements
            .fullscreenButton
            ?.addEventListener(
                "click",

                toggleFullscreen
            );

        /**
         * Reiniciar.
         */

        elements
            .restartTourButton
            ?.addEventListener(
                "click",

                restartTour
            );

        /**
         * Fechar hotspot.
         */

        elements
            .closeFeatureButton
            ?.addEventListener(
                "click",

                closeSelectedFeature
            );

        /**
         * Swipe.
         */

        elements
            .deviceStage
            ?.addEventListener(
                "touchstart",

                handleTouchStart,

                {
                    passive:
                        true
                }
            );

        elements
            .deviceStage
            ?.addEventListener(
                "touchend",

                handleTouchEnd,

                {
                    passive:
                        true
                }
            );

        /**
         * Navegação pelo teclado.
         */

        document.addEventListener(
            "keydown",

            handleKeyboardNavigation
        );

        /**
         * Fullscreen.
         */

        document.addEventListener(
            "fullscreenchange",

            updateFullscreenButton
        );

        /**
         * Mudança de hash.
         */

        window.addEventListener(
            "hashchange",

            function handleHashChange() {
                const index =
                    getScreenIndexFromHash();

                goToScreen(
                    index,

                    {
                        updateHash:
                            false,

                        closeSidebar:
                            false
                    }
                );
            }
        );
    }

    /**
     * ============================================================
     * INICIALIZAÇÃO
     * ============================================================
     */

    function init() {
        createScreenMenu();

        createNavigationDots();

        bindEvents();

        preloadImages();

        /**
         * Descobre se a URL já aponta
         * para alguma tela específica.
         */

        const initialScreenIndex =
            getScreenIndexFromHash();

        state.currentScreenIndex =
            initialScreenIndex;

        /**
         * A apresentação começa
         * sempre em desktop.
         */

        setDevice(
            "desktop"
        );

        /**
         * Carrega a tela inicial.
         */

        goToScreen(
            initialScreenIndex,

            {
                updateHash:
                    true,

                closeSidebar:
                    false
            }
        );

        updateFullscreenButton();
    }

    /**
     * ============================================================
     * API PARA TESTES PELO CONSOLE
     * ============================================================
     *
     * Exemplos:
     *
     * healthCorpTour.next()
     *
     * healthCorpTour.previous()
     *
     * healthCorpTour.goTo(3)
     *
     * healthCorpTour.setDevice("mobile")
     *
     * healthCorpTour.setDevice("tablet")
     *
     * healthCorpTour.getCurrentImage()
     */

    window.healthCorpTour = {
        next:
            nextScreen,

        previous:
            previousScreen,

        goTo:
            goToScreen,

        restart:
            restartTour,

        setDevice:
            setDevice,

        setZoom:
            setZoom,

        resetZoom:
            resetZoom,

        getCurrentScreen:
            function getCurrentScreen() {
                return screens[
                    state
                        .currentScreenIndex
                ];
            },

        getCurrentDevice:
            function getCurrentDevice() {
                return state
                    .currentDevice;
            },

        getCurrentImage:
            function getCurrentImage() {
                return getScreenImagePath(
                    screens[
                        state
                            .currentScreenIndex
                    ]
                );
            }
    };

    /**
     * ============================================================
     * START
     * ============================================================
     */

    if (
        document.readyState ===
        "loading"
    ) {
        document.addEventListener(
            "DOMContentLoaded",

            init
        );
    } else {
        init();
    }
})();