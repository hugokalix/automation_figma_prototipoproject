"use strict";

/**
 * HealthCorp — Apresentação Interativa
 *
 * Este arquivo controla:
 * - troca das telas;
 * - menu lateral;
 * - botões anterior e próximo;
 * - barra de progresso;
 * - indicadores de etapa;
 * - zoom da imagem;
 * - simulação desktop, tablet e celular;
 * - modo tela cheia;
 * - navegação por teclado;
 * - conclusão e reinício do tour;
 * - futuros pontos clicáveis.
 */

(function healthCorpPresentation() {
    const screens = window.screens;

    if (!Array.isArray(screens) || screens.length === 0) {
        console.error(
            "Nenhuma tela foi encontrada. Verifique se o arquivo screens.js foi carregado antes do app.js."
        );

        return;
    }

    /**
     * Estado atual da apresentação.
     */
    const state = {
        currentScreenIndex: 0,
        currentDevice: "desktop",
        zoom: 100,
        touchStartX: null,
        touchEndX: null
    };

    const settings = {
        minZoom: 50,
        maxZoom: 180,
        zoomStep: 10,
        swipeMinimumDistance: 60
    };

    /**
     * Referências aos elementos da página.
     */
    const elements = {
        screenMenu: document.querySelector("#screenMenu"),
        navigationDots: document.querySelector("#navigationDots"),

        screenImage: document.querySelector("#screenImage"),
        screenImageWrapper: document.querySelector("#screenImageWrapper"),
        screenLoading: document.querySelector("#screenLoading"),
        hotspotLayer: document.querySelector("#hotspotLayer"),

        screenTitle: document.querySelector("#screenTitle"),
        screenModule: document.querySelector("#screenModule"),
        infoTitle: document.querySelector("#infoTitle"),
        screenDescription: document.querySelector("#screenDescription"),
        featureList: document.querySelector("#featureList"),
        screenBusinessValue: document.querySelector(
            "#screenBusinessValue"
        ),

        previousButton: document.querySelector("#previousButton"),
        nextButton: document.querySelector("#nextButton"),
        previousScreenName: document.querySelector(
            "#previousScreenName"
        ),
        nextScreenName: document.querySelector("#nextScreenName"),

        tourProgress: document.querySelector("#tourProgress"),

        currentScreenTop: document.querySelector("#currentScreenTop"),
        totalScreensTop: document.querySelector("#totalScreensTop"),

        currentScreenInfo: document.querySelector("#currentScreenInfo"),
        totalScreensInfo: document.querySelector("#totalScreensInfo"),

        currentScreenBottom: document.querySelector(
            "#currentScreenBottom"
        ),
        totalScreensBottom: document.querySelector(
            "#totalScreensBottom"
        ),

        deviceStage: document.querySelector("#deviceStage"),
        deviceFrame: document.querySelector("#deviceFrame"),
        deviceButtons: document.querySelectorAll(".device-button"),
        currentDeviceLabel: document.querySelector(
            "#currentDeviceLabel"
        ),

        zoomOutButton: document.querySelector("#zoomOutButton"),
        zoomInButton: document.querySelector("#zoomInButton"),
        resetZoomButton: document.querySelector("#resetZoomButton"),
        zoomValue: document.querySelector("#zoomValue"),

        fullscreenButton: document.querySelector(
            "#fullscreenButton"
        ),

        selectedFeature: document.querySelector("#selectedFeature"),
        selectedFeatureTitle: document.querySelector(
            "#selectedFeatureTitle"
        ),
        selectedFeatureDescription: document.querySelector(
            "#selectedFeatureDescription"
        ),
        closeFeatureButton: document.querySelector(
            "#closeFeatureButton"
        ),

        completionModal: document.querySelector("#completionModal"),
        restartTourButton: document.querySelector(
            "#restartTourButton"
        ),

        tourSidebar: document.querySelector("#tourSidebar")
    };

    /**
     * Escapa textos que serão inseridos com innerHTML.
     */
    function escapeHTML(value) {
        return String(value ?? "").replace(
            /[&<>"']/g,
            function replaceCharacter(character) {
                const entities = {
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#039;"
                };

                return entities[character];
            }
        );
    }

    /**
     * Garante que o índice solicitado fique dentro do array.
     */
    function normalizeIndex(index) {
        const numericIndex = Number(index);

        if (!Number.isInteger(numericIndex)) {
            return 0;
        }

        return Math.min(
            Math.max(numericIndex, 0),
            screens.length - 1
        );
    }

    /**
     * Cria o menu lateral usando as informações do screens.js.
     */
    function createScreenMenu() {
        if (!elements.screenMenu) {
            return;
        }

        elements.screenMenu.innerHTML = screens
            .map(function createMenuItem(screen, index) {
                const number = String(index + 1).padStart(2, "0");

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
                            <span class="screen-menu-number">
                                ${number}
                            </span>

                            <span class="screen-menu-content">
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
            })
            .join("");
    }

    /**
     * Cria os indicadores inferiores do slider.
     */
    function createNavigationDots() {
        if (!elements.navigationDots) {
            return;
        }

        elements.navigationDots.innerHTML = screens
            .map(function createDot(screen, index) {
                return `
                    <button
                        type="button"
                        class="navigation-dot"
                        data-screen-index="${index}"
                        aria-label="Ir para a tela ${
                            index + 1
                        }: ${escapeHTML(screen.title)}"
                    ></button>
                `;
            })
            .join("");
    }

    /**
     * Mostra o estado de carregamento da imagem.
     */
    function showImageLoading() {
        if (elements.screenLoading) {
            elements.screenLoading.style.display = "flex";
        }

        if (elements.screenImageWrapper) {
            elements.screenImageWrapper.style.opacity = "0";
        }
    }

    /**
     * Remove o estado de carregamento.
     */
    function hideImageLoading() {
        if (elements.screenLoading) {
            elements.screenLoading.style.display = "none";
        }

        if (elements.screenImageWrapper) {
            elements.screenImageWrapper.style.opacity = "1";
        }
    }

    /**
     * Cria uma imagem de aviso quando o arquivo não é encontrado.
     */
    function createImageErrorPlaceholder(screen) {
        const imagePath = escapeHTML(screen.image);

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

        return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
            svg
        )}`;
    }

    /**
     * Carrega a imagem da tela atual.
     */
    function loadScreenImage(screen) {
        if (!elements.screenImage) {
            return;
        }

        showImageLoading();

        let loadingFinished = false;

        function completeLoading() {
            if (loadingFinished) {
                return;
            }

            loadingFinished = true;
            hideImageLoading();
        }

        elements.screenImage.onload = function handleImageLoad() {
            completeLoading();
        };

        elements.screenImage.onerror = function handleImageError() {
            console.error(
                `Não foi possível carregar a imagem: ${screen.image}`
            );

            elements.screenImage.onerror = null;
            elements.screenImage.src =
                createImageErrorPlaceholder(screen);

            completeLoading();
        };

        elements.screenImage.alt =
            screen.alt || `Tela ${screen.title}`;

        elements.screenImage.src = screen.image;

        /**
         * Imagens em cache podem já estar carregadas.
         */
        if (elements.screenImage.complete) {
            window.requestAnimationFrame(function verifyCachedImage() {
                if (elements.screenImage.naturalWidth > 0) {
                    completeLoading();
                }
            });
        }
    }

    /**
     * Atualiza a lista de funcionalidades.
     */
    function renderFeatures(features) {
        if (!elements.featureList) {
            return;
        }

        const validFeatures = Array.isArray(features)
            ? features
            : [];

        elements.featureList.innerHTML = validFeatures
            .map(function createFeature(feature) {
                return `
                    <li>
                        <span
                            class="feature-check"
                            aria-hidden="true"
                        >
                            ✓
                        </span>

                        <span>
                            ${escapeHTML(feature)}
                        </span>
                    </li>
                `;
            })
            .join("");
    }

    /**
     * Atualiza as informações de navegação.
     */
    function updateNavigationButtons() {
        const currentIndex = state.currentScreenIndex;
        const isFirstScreen = currentIndex === 0;
        const isLastScreen =
            currentIndex === screens.length - 1;

        const previousScreen =
            screens[currentIndex - 1] || null;

        const nextScreen = screens[currentIndex + 1] || null;

        if (elements.previousButton) {
            elements.previousButton.disabled = isFirstScreen;

            elements.previousButton.classList.toggle(
                "disabled",
                isFirstScreen
            );
        }

        if (elements.previousScreenName) {
            elements.previousScreenName.textContent =
                previousScreen?.shortTitle ||
                previousScreen?.title ||
                "Início";
        }

        if (elements.nextButton) {
            elements.nextButton.classList.toggle(
                "is-finish",
                isLastScreen
            );

            const nextSmall =
                elements.nextButton.querySelector("small");

            if (nextSmall) {
                nextSmall.textContent = isLastScreen
                    ? "Finalizar"
                    : "Próxima tela";
            }
        }

        if (elements.nextScreenName) {
            elements.nextScreenName.textContent = isLastScreen
                ? "Concluir apresentação"
                : nextScreen?.shortTitle ||
                  nextScreen?.title ||
                  "Próxima";
        }
    }

    /**
     * Atualiza a barra de progresso.
     */
    function updateProgress() {
        const progress =
            ((state.currentScreenIndex + 1) / screens.length) *
            100;

        if (!elements.tourProgress) {
            return;
        }

        elements.tourProgress.style.width = `${progress}%`;

        const progressContainer =
            elements.tourProgress.parentElement;

        if (progressContainer) {
            progressContainer.setAttribute(
                "aria-valuenow",
                String(Math.round(progress))
            );
        }
    }

    /**
     * Atualiza todos os contadores.
     */
    function updateCounters() {
        const current = String(state.currentScreenIndex + 1);
        const total = String(screens.length);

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

        currentElements.forEach(function updateCurrent(element) {
            if (element) {
                element.textContent = current;
            }
        });

        totalElements.forEach(function updateTotal(element) {
            if (element) {
                element.textContent = total;
            }
        });
    }

    /**
     * Marca a tela atual no menu e nos indicadores.
     */
    function updateActiveNavigation() {
        const menuItems = document.querySelectorAll(
            ".screen-menu-item"
        );

        const dots = document.querySelectorAll(
            ".navigation-dot"
        );

        menuItems.forEach(function updateMenuItem(item) {
            const itemIndex = Number(
                item.dataset.screenIndex
            );

            const isActive =
                itemIndex === state.currentScreenIndex;

            item.classList.toggle("active", isActive);

            if (isActive) {
                item.setAttribute("aria-current", "step");
            } else {
                item.removeAttribute("aria-current");
            }
        });

        dots.forEach(function updateDot(dot) {
            const dotIndex = Number(dot.dataset.screenIndex);

            const isActive =
                dotIndex === state.currentScreenIndex;

            dot.classList.toggle("active", isActive);

            dot.setAttribute(
                "aria-current",
                isActive ? "step" : "false"
            );
        });
    }

    /**
     * Fecha a explicação de um hotspot.
     */
    function closeSelectedFeature() {
        if (!elements.selectedFeature) {
            return;
        }

        elements.selectedFeature.hidden = true;

        if (elements.selectedFeatureTitle) {
            elements.selectedFeatureTitle.textContent = "";
        }

        if (elements.selectedFeatureDescription) {
            elements.selectedFeatureDescription.textContent = "";
        }
    }

    /**
     * Exibe a explicação de um hotspot.
     */
    function showSelectedFeature(hotspot) {
        if (
            !hotspot ||
            !elements.selectedFeature ||
            !elements.selectedFeatureTitle ||
            !elements.selectedFeatureDescription
        ) {
            return;
        }

        elements.selectedFeatureTitle.textContent =
            hotspot.title || "Funcionalidade";

        elements.selectedFeatureDescription.textContent =
            hotspot.description || "";

        elements.selectedFeature.hidden = false;

        elements.selectedFeature.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }

    /**
     * Cria os futuros pontos clicáveis sobre a imagem.
     *
     * Exemplo esperado em screens.js:
     *
     * hotspots: [
     *     {
     *         x: 50,
     *         y: 30,
     *         title: "Buscar profissional",
     *         description: "Permite localizar..."
     *     }
     * ]
     */
    function renderHotspots(hotspots) {
        if (!elements.hotspotLayer) {
            return;
        }

        elements.hotspotLayer.innerHTML = "";

        if (!Array.isArray(hotspots)) {
            return;
        }

        hotspots.forEach(function createHotspot(
            hotspot,
            hotspotIndex
        ) {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "hotspot-button";
            button.dataset.hotspotIndex = String(hotspotIndex);

            button.style.left = `${Number(hotspot.x) || 0}%`;
            button.style.top = `${Number(hotspot.y) || 0}%`;

            button.setAttribute(
                "aria-label",
                hotspot.title ||
                    `Funcionalidade ${hotspotIndex + 1}`
            );

            button.innerHTML = `
                <span>${hotspotIndex + 1}</span>
            `;

            button.addEventListener(
                "click",
                function handleHotspotClick() {
                    showSelectedFeature(hotspot);
                }
            );

            elements.hotspotLayer.appendChild(button);
        });
    }

    /**
     * Fecha o menu lateral em telas pequenas.
     */
    function closeMobileSidebar() {
        if (
            window.innerWidth >= 992 ||
            !elements.tourSidebar ||
            typeof window.bootstrap === "undefined"
        ) {
            return;
        }

        const offcanvas =
            window.bootstrap.Offcanvas.getInstance(
                elements.tourSidebar
            );

        if (offcanvas) {
            offcanvas.hide();
        }
    }

    /**
     * Atualiza a URL com a tela atual.
     */
    function updateURL(screen) {
        if (!screen.slug) {
            return;
        }

        const newURL = `${window.location.pathname}${window.location.search}#${screen.slug}`;

        window.history.replaceState(null, "", newURL);
    }

    /**
     * Exibe uma tela específica.
     */
    function goToScreen(
        requestedIndex,
        options = {}
    ) {
        const {
            updateHash = true,
            closeSidebar = true
        } = options;

        const index = normalizeIndex(requestedIndex);
        const screen = screens[index];

        state.currentScreenIndex = index;

        closeSelectedFeature();
        resetZoom();

        if (elements.screenTitle) {
            elements.screenTitle.textContent = screen.title;
        }

        if (elements.screenModule) {
            elements.screenModule.textContent = screen.module;
        }

        if (elements.infoTitle) {
            elements.infoTitle.textContent =
                screen.infoTitle || screen.title;
        }

        if (elements.screenDescription) {
            elements.screenDescription.textContent =
                screen.description || "";
        }

        if (elements.screenBusinessValue) {
            elements.screenBusinessValue.textContent =
                screen.businessValue || "";
        }

        renderFeatures(screen.features);
        renderHotspots(screen.hotspots);
        loadScreenImage(screen);

        updateCounters();
        updateProgress();
        updateNavigationButtons();
        updateActiveNavigation();

        document.title = `${screen.title} | HealthCorp Tour`;

        if (updateHash) {
            updateURL(screen);
        }

        if (closeSidebar) {
            closeMobileSidebar();
        }
    }

    /**
     * Vai para a tela seguinte.
     */
    function nextScreen() {
        const isLastScreen =
            state.currentScreenIndex === screens.length - 1;

        if (isLastScreen) {
            showCompletionModal();
            return;
        }

        goToScreen(state.currentScreenIndex + 1);
    }

    /**
     * Volta para a tela anterior.
     */
    function previousScreen() {
        if (state.currentScreenIndex === 0) {
            return;
        }

        goToScreen(state.currentScreenIndex - 1);
    }

    /**
     * Exibe o modal de conclusão.
     */
    function showCompletionModal() {
        if (!elements.completionModal) {
            window.alert("Apresentação concluída!");
            return;
        }

        if (
            typeof window.bootstrap !== "undefined" &&
            window.bootstrap.Modal
        ) {
            const modal =
                window.bootstrap.Modal.getOrCreateInstance(
                    elements.completionModal
                );

            modal.show();
            return;
        }

        window.alert("Apresentação concluída!");
    }

    /**
     * Reinicia a apresentação.
     */
    function restartTour() {
        if (
            elements.completionModal &&
            typeof window.bootstrap !== "undefined" &&
            window.bootstrap.Modal
        ) {
            const modal =
                window.bootstrap.Modal.getInstance(
                    elements.completionModal
                );

            if (modal) {
                modal.hide();
            }
        }

        setDevice("desktop");
        goToScreen(0);
    }

    /**
     * Aplica o zoom.
     */
    function applyZoom() {
        state.zoom = Math.min(
            Math.max(state.zoom, settings.minZoom),
            settings.maxZoom
        );

        if (elements.screenImageWrapper) {
            elements.screenImageWrapper.style.transform =
                `scale(${state.zoom / 100})`;

            elements.screenImageWrapper.style.transformOrigin =
                "top center";
        }

        if (elements.zoomValue) {
            elements.zoomValue.textContent = `${state.zoom}%`;
        }

        if (elements.zoomOutButton) {
            elements.zoomOutButton.disabled =
                state.zoom <= settings.minZoom;
        }

        if (elements.zoomInButton) {
            elements.zoomInButton.disabled =
                state.zoom >= settings.maxZoom;
        }
    }

    /**
     * Define um novo nível de zoom.
     */
    function setZoom(newZoom) {
        state.zoom = Number(newZoom);
        applyZoom();
    }

    /**
     * Restaura o zoom original.
     */
    function resetZoom() {
        setZoom(100);

        if (elements.deviceStage) {
            elements.deviceStage.scrollTop = 0;
            elements.deviceStage.scrollLeft = 0;
        }
    }

    /**
     * Alterna entre desktop, tablet e celular.
     *
     * Neste primeiro momento, o sistema reduz a moldura onde
     * a imagem desktop é apresentada. Posteriormente, essa área
     * poderá receber versões HTML realmente responsivas.
     */
    function setDevice(requestedDevice) {
        const validDevices = [
            "desktop",
            "tablet",
            "mobile"
        ];

        const device = validDevices.includes(requestedDevice)
            ? requestedDevice
            : "desktop";

        state.currentDevice = device;

        const labels = {
            desktop: "Desktop",
            tablet: "Tablet",
            mobile: "Celular"
        };

        const frameWidths = {
            desktop: "100%",
            tablet: "820px",
            mobile: "390px"
        };

        if (elements.deviceStage) {
            elements.deviceStage.classList.remove(
                "device-desktop",
                "device-tablet",
                "device-mobile"
            );

            elements.deviceStage.classList.add(
                `device-${device}`
            );

            elements.deviceStage.dataset.device = device;
        }

        if (elements.deviceFrame) {
            elements.deviceFrame.style.width =
                frameWidths[device];

            elements.deviceFrame.style.maxWidth = "100%";
            elements.deviceFrame.style.marginInline = "auto";
        }

        elements.deviceButtons.forEach(
            function updateDeviceButton(button) {
                const isActive =
                    button.dataset.device === device;

                button.classList.toggle("active", isActive);

                button.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            }
        );

        if (elements.currentDeviceLabel) {
            elements.currentDeviceLabel.textContent =
                labels[device];
        }

        resetZoom();
    }

    /**
     * Alterna o modo tela cheia.
     */
    async function toggleFullscreen() {
        try {
            if (!document.fullscreenElement) {
                await document.documentElement.requestFullscreen();
            } else {
                await document.exitFullscreen();
            }
        } catch (error) {
            console.error(
                "Não foi possível alterar o modo tela cheia.",
                error
            );
        }
    }

    /**
     * Atualiza o estado visual do botão de tela cheia.
     */
    function updateFullscreenButton() {
        if (!elements.fullscreenButton) {
            return;
        }

        const isFullscreen = Boolean(
            document.fullscreenElement
        );

        elements.fullscreenButton.classList.toggle(
            "active",
            isFullscreen
        );

        elements.fullscreenButton.title = isFullscreen
            ? "Sair da tela cheia"
            : "Abrir apresentação em tela cheia";

        const text =
            elements.fullscreenButton.querySelector(
                "span:last-child"
            );

        if (
            text &&
            text.textContent.trim() !== "⛶"
        ) {
            text.textContent = isFullscreen
                ? "Sair"
                : "Apresentar";
        }
    }

    /**
     * Verifica se o usuário está escrevendo em algum campo.
     */
    function isTypingElement(element) {
        if (!element) {
            return false;
        }

        const tagName = element.tagName?.toLowerCase();

        return (
            tagName === "input" ||
            tagName === "textarea" ||
            tagName === "select" ||
            element.isContentEditable
        );
    }

    /**
     * Navegação pelo teclado.
     */
    function handleKeyboardNavigation(event) {
        if (isTypingElement(document.activeElement)) {
            return;
        }

        switch (event.key) {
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
                goToScreen(0);
                break;

            case "End":
                event.preventDefault();
                goToScreen(screens.length - 1);
                break;

            case "+":
            case "=":
                event.preventDefault();
                setZoom(state.zoom + settings.zoomStep);
                break;

            case "-":
            case "_":
                event.preventDefault();
                setZoom(state.zoom - settings.zoomStep);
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
     * Registra o início de um gesto no celular.
     */
    function handleTouchStart(event) {
        state.touchStartX =
            event.changedTouches[0]?.screenX ?? null;
    }

    /**
     * Registra o final do gesto e troca a tela.
     */
    function handleTouchEnd(event) {
        state.touchEndX =
            event.changedTouches[0]?.screenX ?? null;

        if (
            state.touchStartX === null ||
            state.touchEndX === null
        ) {
            return;
        }

        const difference =
            state.touchEndX - state.touchStartX;

        if (
            Math.abs(difference) <
            settings.swipeMinimumDistance
        ) {
            return;
        }

        if (difference < 0) {
            nextScreen();
        } else {
            previousScreen();
        }

        state.touchStartX = null;
        state.touchEndX = null;
    }

    /**
     * Identifica a tela informada na URL.
     */
    function getScreenIndexFromHash() {
        const slug = window.location.hash
            .replace("#", "")
            .trim();

        if (!slug) {
            return 0;
        }

        const index = screens.findIndex(
            function findScreen(screen) {
                return screen.slug === slug;
            }
        );

        return index >= 0 ? index : 0;
    }

    /**
     * Pré-carrega as imagens para reduzir atrasos.
     */
    function preloadImages() {
        screens.forEach(function preloadScreenImage(screen) {
            const image = new Image();
            image.src = screen.image;
        });
    }

    /**
     * Eventos do menu, slider e controles.
     */
    function bindEvents() {
        elements.previousButton?.addEventListener(
            "click",
            previousScreen
        );

        elements.nextButton?.addEventListener(
            "click",
            nextScreen
        );

        elements.screenMenu?.addEventListener(
            "click",
            function handleMenuClick(event) {
                const button = event.target.closest(
                    "[data-screen-index]"
                );

                if (!button) {
                    return;
                }

                goToScreen(
                    Number(button.dataset.screenIndex)
                );
            }
        );

        elements.navigationDots?.addEventListener(
            "click",
            function handleDotClick(event) {
                const dot = event.target.closest(
                    "[data-screen-index]"
                );

                if (!dot) {
                    return;
                }

                goToScreen(
                    Number(dot.dataset.screenIndex)
                );
            }
        );

        elements.deviceButtons.forEach(
            function registerDeviceButton(button) {
                button.addEventListener(
                    "click",
                    function handleDeviceClick() {
                        setDevice(button.dataset.device);
                    }
                );
            }
        );

        elements.zoomOutButton?.addEventListener(
            "click",
            function decreaseZoom() {
                setZoom(
                    state.zoom - settings.zoomStep
                );
            }
        );

        elements.zoomInButton?.addEventListener(
            "click",
            function increaseZoom() {
                setZoom(
                    state.zoom + settings.zoomStep
                );
            }
        );

        elements.resetZoomButton?.addEventListener(
            "click",
            resetZoom
        );

        elements.fullscreenButton?.addEventListener(
            "click",
            toggleFullscreen
        );

        elements.restartTourButton?.addEventListener(
            "click",
            restartTour
        );

        elements.closeFeatureButton?.addEventListener(
            "click",
            closeSelectedFeature
        );

        elements.deviceStage?.addEventListener(
            "touchstart",
            handleTouchStart,
            {
                passive: true
            }
        );

        elements.deviceStage?.addEventListener(
            "touchend",
            handleTouchEnd,
            {
                passive: true
            }
        );

        document.addEventListener(
            "keydown",
            handleKeyboardNavigation
        );

        document.addEventListener(
            "fullscreenchange",
            updateFullscreenButton
        );

        window.addEventListener(
            "hashchange",
            function handleHashChange() {
                const index = getScreenIndexFromHash();

                goToScreen(index, {
                    updateHash: false,
                    closeSidebar: false
                });
            }
        );
    }

    /**
     * Inicializa a apresentação.
     */
    function init() {
        createScreenMenu();
        createNavigationDots();
        bindEvents();
        preloadImages();

        setDevice("desktop");

        const initialScreenIndex =
            getScreenIndexFromHash();

        goToScreen(initialScreenIndex, {
            updateHash: true,
            closeSidebar: false
        });

        updateFullscreenButton();
    }

    /**
     * API opcional para testes no console do navegador.
     *
     * Exemplos:
     * healthCorpTour.next()
     * healthCorpTour.previous()
     * healthCorpTour.goTo(3)
     * healthCorpTour.setDevice("mobile")
     */
    window.healthCorpTour = {
        next: nextScreen,
        previous: previousScreen,
        goTo: goToScreen,
        restart: restartTour,
        setDevice,
        setZoom,
        resetZoom,
        getCurrentScreen: function getCurrentScreen() {
            return screens[state.currentScreenIndex];
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            init
        );
    } else {
        init();
    }
})();