"use strict";

/**
 * HealthCorp — Visualizador detalhado
 *
 * Responsabilidades:
 * - abrir a imagem atual em um visualizador;
 * - aplicar zoom real;
 * - movimentar a imagem horizontalmente e verticalmente;
 * - zoom pela roda do mouse;
 * - arrastar com mouse ou toque;
 * - gesto de pinça em telas sensíveis ao toque;
 * - ajustar imagem à tela;
 * - visualizar em tamanho real;
 * - entrar em tela cheia;
 * - controlar o visualizador pelo teclado.
 */

(function healthCorpImageViewer() {
    /**
     * Configurações gerais.
     */
    const settings = {
        minimumScale: 0.1,
        maximumScale: 5,
        zoomStep: 0.2,
        wheelSensitivity: 0.0015,
        keyboardPanStep: 70,
        visibleStagePadding: 48
    };

    /**
     * Estado atual do visualizador.
     */
    const state = {
        isOpen: false,
        imageLoaded: false,

        scale: 1,
        fitScale: 1,

        translateX: 0,
        translateY: 0,

        mode: "fit",

        isDragging: false,
        dragPointerId: null,

        dragStartX: 0,
        dragStartY: 0,

        translateStartX: 0,
        translateStartY: 0,

        pinchStart: null,

        activePointers: new Map(),

        lastFocusedElement: null,
        currentSource: null,

        animationFrameId: null
    };

    /**
     * Elementos do visualizador.
     */
    const elements = {
        viewer: document.querySelector("#screenViewer"),
        viewerTitle: document.querySelector("#viewerTitle"),

        stage: document.querySelector("#viewerStage"),

        imageContainer: document.querySelector(
            "#viewerImageContainer"
        ),

        image: document.querySelector("#viewerImage"),

        loading: document.querySelector("#viewerLoading"),
        error: document.querySelector("#viewerError"),

        zoomOutButton: document.querySelector("#viewerZoomOut"),
        zoomInButton: document.querySelector("#viewerZoomIn"),

        fitButton: document.querySelector("#viewerFit"),
        actualSizeButton: document.querySelector(
            "#viewerActualSize"
        ),

        resetButton: document.querySelector("#viewerReset"),

        fullscreenButton: document.querySelector(
            "#viewerFullscreen"
        ),

        closeButton: document.querySelector("#viewerClose"),

        zoomValue: document.querySelector("#viewerZoomValue"),
        zoomStatus: document.querySelector("#viewerZoomStatus"),

        positionStatus: document.querySelector(
            "#viewerPositionStatus"
        ),

        openViewerButton: document.querySelector(
            "#openViewerButton"
        ),

        mainScreenImage: document.querySelector("#screenImage"),
        mainScreenTitle: document.querySelector("#screenTitle")
    };

    /**
     * Confirma se os elementos essenciais existem.
     */
    function validateElements() {
        const requiredElements = [
            elements.viewer,
            elements.stage,
            elements.imageContainer,
            elements.image
        ];

        const isValid = requiredElements.every(Boolean);

        if (!isValid) {
            console.error(
                "O visualizador HealthCorp não pôde ser iniciado. Verifique os elementos do index.html."
            );
        }

        return isValid;
    }

    /**
     * Limita um número dentro de um intervalo.
     */
    function clamp(value, minimum, maximum) {
        return Math.min(
            Math.max(value, minimum),
            maximum
        );
    }

    /**
     * Obtém as dimensões internas disponíveis do palco.
     */
    function getStageDimensions() {
        if (!elements.stage) {
            return {
                width: 0,
                height: 0
            };
        }

        const rectangle =
            elements.stage.getBoundingClientRect();

        const availableWidth = Math.max(
            rectangle.width - settings.visibleStagePadding,
            1
        );

        const availableHeight = Math.max(
            rectangle.height - settings.visibleStagePadding,
            1
        );

        return {
            width: availableWidth,
            height: availableHeight
        };
    }

    /**
     * Obtém as dimensões naturais da imagem.
     */
    function getNaturalImageDimensions() {
        return {
            width: elements.image?.naturalWidth || 0,
            height: elements.image?.naturalHeight || 0
        };
    }

    /**
     * Calcula o zoom necessário para ajustar a imagem ao palco.
     */
    function calculateFitScale() {
        const stage = getStageDimensions();
        const image = getNaturalImageDimensions();

        if (
            stage.width <= 0 ||
            stage.height <= 0 ||
            image.width <= 0 ||
            image.height <= 0
        ) {
            return 1;
        }

        const horizontalScale =
            stage.width / image.width;

        const verticalScale =
            stage.height / image.height;

        /**
         * Não amplia acima de 100% ao usar "Ajustar".
         */
        return Math.min(
            horizontalScale,
            verticalScale,
            1
        );
    }

    /**
     * Restringe a posição para evitar que a imagem
     * seja completamente perdida fora do palco.
     */
    function constrainPosition() {
        if (!state.imageLoaded) {
            return;
        }

        const stageRectangle =
            elements.stage.getBoundingClientRect();

        const imageDimensions =
            getNaturalImageDimensions();

        const displayedWidth =
            imageDimensions.width * state.scale;

        const displayedHeight =
            imageDimensions.height * state.scale;

        /**
         * Quando a imagem é maior que o palco,
         * permite movimentá-la até suas bordas.
         *
         * Quando ela cabe completamente, permanece centralizada.
         */
        const maximumTranslateX = Math.max(
            0,
            (displayedWidth - stageRectangle.width) / 2
        );

        const maximumTranslateY = Math.max(
            0,
            (displayedHeight - stageRectangle.height) / 2
        );

        state.translateX = clamp(
            state.translateX,
            -maximumTranslateX,
            maximumTranslateX
        );

        state.translateY = clamp(
            state.translateY,
            -maximumTranslateY,
            maximumTranslateY
        );
    }

    /**
     * Atualiza os indicadores do visualizador.
     */
    function updateStatus() {
        const percentage = Math.round(
            state.scale * 100
        );

        if (elements.zoomValue) {
            elements.zoomValue.textContent =
                `${percentage}%`;
        }

        if (elements.zoomStatus) {
            elements.zoomStatus.textContent =
                `${percentage}%`;
        }

        if (elements.positionStatus) {
            const positionX = Math.round(
                state.translateX
            );

            const positionY = Math.round(
                state.translateY
            );

            elements.positionStatus.textContent =
                `${positionX}, ${positionY}`;
        }

        if (elements.zoomOutButton) {
            elements.zoomOutButton.disabled =
                state.scale <= settings.minimumScale;
        }

        if (elements.zoomInButton) {
            elements.zoomInButton.disabled =
                state.scale >= settings.maximumScale;
        }

        if (elements.fitButton) {
            elements.fitButton.classList.toggle(
                "active",
                state.mode === "fit"
            );
        }

        if (elements.actualSizeButton) {
            elements.actualSizeButton.classList.toggle(
                "active",
                state.mode === "actual"
            );
        }
    }

    /**
     * Aplica visualmente o zoom e a posição.
     */
    function renderTransform() {
        if (!elements.imageContainer) {
            return;
        }

        constrainPosition();

        elements.imageContainer.style.transform = `
            translate(-50%, -50%)
            translate3d(
                ${state.translateX}px,
                ${state.translateY}px,
                0
            )
            scale(${state.scale})
        `;

        updateStatus();
    }

    /**
     * Agenda a atualização para o próximo frame.
     */
    function requestRender() {
        if (state.animationFrameId !== null) {
            return;
        }

        state.animationFrameId =
            window.requestAnimationFrame(
                function renderNextFrame() {
                    state.animationFrameId = null;
                    renderTransform();
                }
            );
    }

    /**
     * Converte um ponto da tela em coordenadas
     * relativas ao centro do palco.
     */
    function getPointRelativeToStage(
        clientX,
        clientY
    ) {
        const rectangle =
            elements.stage.getBoundingClientRect();

        return {
            x:
                clientX -
                rectangle.left -
                rectangle.width / 2,

            y:
                clientY -
                rectangle.top -
                rectangle.height / 2
        };
    }

    /**
     * Aplica um novo zoom mantendo um ponto específico
     * da imagem sob o cursor.
     */
    function setScale(
        requestedScale,
        anchor = null,
        mode = "custom"
    ) {
        if (!state.imageLoaded) {
            return;
        }

        const oldScale = state.scale;

        const newScale = clamp(
            requestedScale,
            settings.minimumScale,
            settings.maximumScale
        );

        if (newScale === oldScale) {
            return;
        }

        /**
         * Quando existe um ponto de referência,
         * mantém esse ponto sob o cursor durante o zoom.
         */
        if (
            anchor &&
            Number.isFinite(anchor.x) &&
            Number.isFinite(anchor.y)
        ) {
            const imagePointX =
                (anchor.x - state.translateX) /
                oldScale;

            const imagePointY =
                (anchor.y - state.translateY) /
                oldScale;

            state.translateX =
                anchor.x -
                imagePointX * newScale;

            state.translateY =
                anchor.y -
                imagePointY * newScale;
        }

        state.scale = newScale;
        state.mode = mode;

        requestRender();
    }

    /**
     * Aumenta o zoom.
     */
    function zoomIn() {
        setScale(
            state.scale + settings.zoomStep
        );
    }

    /**
     * Diminui o zoom.
     */
    function zoomOut() {
        setScale(
            state.scale - settings.zoomStep
        );
    }

    /**
     * Ajusta a imagem dentro do visualizador.
     */
    function fitImageToStage() {
        if (!state.imageLoaded) {
            return;
        }

        state.fitScale = calculateFitScale();
        state.scale = state.fitScale;

        state.translateX = 0;
        state.translateY = 0;

        state.mode = "fit";

        requestRender();
    }

    /**
     * Exibe a imagem no tamanho real.
     */
    function showActualSize() {
        if (!state.imageLoaded) {
            return;
        }

        state.scale = 1;
        state.translateX = 0;
        state.translateY = 0;

        state.mode = "actual";

        requestRender();
    }

    /**
     * Restaura zoom e posição.
     */
    function resetViewer() {
        fitImageToStage();
    }

    /**
     * Mostra o carregamento da imagem.
     */
    function showLoading() {
        state.imageLoaded = false;

        if (elements.loading) {
            elements.loading.hidden = false;
        }

        if (elements.error) {
            elements.error.hidden = true;
        }

        if (elements.imageContainer) {
            elements.imageContainer.style.visibility =
                "hidden";
        }
    }

    /**
     * Finaliza o carregamento da imagem.
     */
    function hideLoading() {
        if (elements.loading) {
            elements.loading.hidden = true;
        }

        if (elements.imageContainer) {
            elements.imageContainer.style.visibility =
                "visible";
        }
    }

    /**
     * Mostra uma mensagem de erro.
     */
    function showError() {
        state.imageLoaded = false;

        if (elements.loading) {
            elements.loading.hidden = true;
        }

        if (elements.error) {
            elements.error.hidden = false;
        }

        if (elements.imageContainer) {
            elements.imageContainer.style.visibility =
                "hidden";
        }
    }

    /**
     * Carrega uma imagem dentro do visualizador.
     */
    function loadImage(source, alternativeText) {
        if (!source || !elements.image) {
            showError();
            return;
        }

        showLoading();

        state.currentSource = source;

        elements.image.onload =
            function handleViewerImageLoad() {
                /**
                 * Evita aplicar o carregamento de uma imagem
                 * antiga depois que outra já foi solicitada.
                 */
                if (
                    elements.image.src !==
                    state.currentSource
                ) {
                    return;
                }

                state.imageLoaded = true;

                hideLoading();

                window.requestAnimationFrame(
                    function fitLoadedImage() {
                        fitImageToStage();
                    }
                );
            };

        elements.image.onerror =
            function handleViewerImageError() {
                console.error(
                    `Não foi possível abrir a imagem no visualizador: ${source}`
                );

                showError();
            };

        elements.image.alt =
            alternativeText ||
            "Tela ampliada da plataforma HealthCorp";

        elements.image.src = source;
    }

    /**
     * Bloqueia a rolagem da página.
     */
    function lockPageScroll() {
        document.body.dataset.viewerOverflow =
            document.body.style.overflow || "";

        document.body.style.overflow = "hidden";
        document.body.classList.add("viewer-open");
    }

    /**
     * Restaura a rolagem da página.
     */
    function unlockPageScroll() {
        document.body.style.overflow =
            document.body.dataset.viewerOverflow || "";

        delete document.body.dataset.viewerOverflow;

        document.body.classList.remove("viewer-open");
    }

    /**
     * Abre o visualizador.
     */
    function openViewer(options = {}) {
        if (!validateElements()) {
            return;
        }

        const source =
            options.src ||
            elements.mainScreenImage?.currentSrc ||
            elements.mainScreenImage?.src;

        const title =
            options.title ||
            elements.mainScreenTitle?.textContent ||
            "Tela HealthCorp";

        const alternativeText =
            options.alt ||
            elements.mainScreenImage?.alt ||
            `Visualização detalhada de ${title}`;

        if (!source) {
            console.error(
                "Nenhuma imagem foi informada para o visualizador."
            );

            return;
        }

        state.lastFocusedElement =
            document.activeElement;

        state.isOpen = true;
        state.activePointers.clear();
        state.pinchStart = null;

        if (elements.viewerTitle) {
            elements.viewerTitle.textContent =
                title.trim();
        }

        elements.viewer.hidden = false;

        elements.viewer.setAttribute(
            "aria-hidden",
            "false"
        );

        lockPageScroll();

        /**
         * Aguarda o navegador inserir o visualizador
         * no layout antes de aplicar a animação.
         */
        window.requestAnimationFrame(function showViewer() {
            elements.viewer.classList.add("is-open");

            elements.stage?.focus({
                preventScroll: true
            });
        });

        loadImage(source, alternativeText);
    }

    /**
     * Fecha o visualizador.
     */
    async function closeViewer() {
        if (!state.isOpen) {
            return;
        }

        /**
         * Sai primeiro da tela cheia caso o visualizador
         * esteja ocupando toda a tela.
         */
        if (
            document.fullscreenElement ===
            elements.viewer
        ) {
            try {
                await document.exitFullscreen();
            } catch (error) {
                console.error(
                    "Não foi possível sair da tela cheia.",
                    error
                );
            }
        }

        state.isOpen = false;
        state.isDragging = false;
        state.activePointers.clear();
        state.pinchStart = null;

        elements.stage?.classList.remove(
            "is-dragging"
        );

        elements.viewer.classList.remove("is-open");

        elements.viewer.setAttribute(
            "aria-hidden",
            "true"
        );

        unlockPageScroll();

        /**
         * Pequeno atraso para permitir a animação CSS.
         */
        window.setTimeout(function hideViewer() {
            if (!state.isOpen) {
                elements.viewer.hidden = true;
            }
        }, 180);

        if (
            state.lastFocusedElement &&
            typeof state.lastFocusedElement.focus ===
                "function"
        ) {
            state.lastFocusedElement.focus({
                preventScroll: true
            });
        }
    }

    /**
     * Abre a tela atualmente exibida.
     */
    function openCurrentScreen() {
        const image =
            elements.mainScreenImage;

        if (!image) {
            return;
        }

        openViewer({
            src: image.currentSrc || image.src,
            alt: image.alt,
            title:
                elements.mainScreenTitle?.textContent ||
                "Tela HealthCorp"
        });
    }

    /**
     * Zoom com a roda do mouse.
     */
    function handleWheel(event) {
        if (
            !state.isOpen ||
            !state.imageLoaded
        ) {
            return;
        }

        event.preventDefault();

        const anchor =
            getPointRelativeToStage(
                event.clientX,
                event.clientY
            );

        const zoomFactor = Math.exp(
            -event.deltaY *
                settings.wheelSensitivity
        );

        setScale(
            state.scale * zoomFactor,
            anchor
        );
    }

    /**
     * Calcula a distância entre dois ponteiros.
     */
    function getPointerDistance(
        firstPointer,
        secondPointer
    ) {
        return Math.hypot(
            secondPointer.x - firstPointer.x,
            secondPointer.y - firstPointer.y
        );
    }

    /**
     * Calcula o ponto central entre dois ponteiros.
     */
    function getPointerMidpoint(
        firstPointer,
        secondPointer
    ) {
        return {
            x:
                (firstPointer.x +
                    secondPointer.x) /
                2,

            y:
                (firstPointer.y +
                    secondPointer.y) /
                2
        };
    }

    /**
     * Inicia o gesto de pinça.
     */
    function startPinchGesture() {
        const pointers = Array.from(
            state.activePointers.values()
        );

        if (pointers.length < 2) {
            state.pinchStart = null;
            return;
        }

        const firstPointer = pointers[0];
        const secondPointer = pointers[1];

        const midpoint = getPointerMidpoint(
            firstPointer,
            secondPointer
        );

        const relativeMidpoint =
            getPointRelativeToStage(
                midpoint.x,
                midpoint.y
            );

        state.pinchStart = {
            distance: getPointerDistance(
                firstPointer,
                secondPointer
            ),

            scale: state.scale,

            imagePointX:
                (
                    relativeMidpoint.x -
                    state.translateX
                ) / state.scale,

            imagePointY:
                (
                    relativeMidpoint.y -
                    state.translateY
                ) / state.scale
        };

        state.isDragging = false;

        elements.stage?.classList.remove(
            "is-dragging"
        );
    }

    /**
     * Atualiza o gesto de pinça.
     */
    function updatePinchGesture() {
        if (!state.pinchStart) {
            return;
        }

        const pointers = Array.from(
            state.activePointers.values()
        );

        if (pointers.length < 2) {
            return;
        }

        const firstPointer = pointers[0];
        const secondPointer = pointers[1];

        const currentDistance =
            getPointerDistance(
                firstPointer,
                secondPointer
            );

        if (state.pinchStart.distance <= 0) {
            return;
        }

        const scaleRatio =
            currentDistance /
            state.pinchStart.distance;

        const newScale = clamp(
            state.pinchStart.scale * scaleRatio,
            settings.minimumScale,
            settings.maximumScale
        );

        const midpoint = getPointerMidpoint(
            firstPointer,
            secondPointer
        );

        const relativeMidpoint =
            getPointRelativeToStage(
                midpoint.x,
                midpoint.y
            );

        state.scale = newScale;

        state.translateX =
            relativeMidpoint.x -
            state.pinchStart.imagePointX *
                newScale;

        state.translateY =
            relativeMidpoint.y -
            state.pinchStart.imagePointY *
                newScale;

        state.mode = "custom";

        requestRender();
    }

    /**
     * Inicia o movimento da imagem.
     */
    function handlePointerDown(event) {
        if (
            !state.isOpen ||
            !state.imageLoaded
        ) {
            return;
        }

        if (
            event.pointerType === "mouse" &&
            event.button !== 0
        ) {
            return;
        }

        state.activePointers.set(
            event.pointerId,
            {
                x: event.clientX,
                y: event.clientY
            }
        );

        try {
            elements.stage.setPointerCapture(
                event.pointerId
            );
        } catch (error) {
            /**
             * Alguns navegadores podem não permitir
             * a captura em determinadas situações.
             */
        }

        if (state.activePointers.size === 2) {
            startPinchGesture();
            return;
        }

        if (state.activePointers.size > 2) {
            return;
        }

        state.isDragging = true;
        state.dragPointerId = event.pointerId;

        state.dragStartX = event.clientX;
        state.dragStartY = event.clientY;

        state.translateStartX =
            state.translateX;

        state.translateStartY =
            state.translateY;

        elements.stage.classList.add(
            "is-dragging"
        );

        event.preventDefault();
    }

    /**
     * Movimenta a imagem ou aplica o gesto de pinça.
     */
    function handlePointerMove(event) {
        if (
            !state.activePointers.has(
                event.pointerId
            )
        ) {
            return;
        }

        state.activePointers.set(
            event.pointerId,
            {
                x: event.clientX,
                y: event.clientY
            }
        );

        if (state.activePointers.size >= 2) {
            updatePinchGesture();
            event.preventDefault();
            return;
        }

        if (
            !state.isDragging ||
            state.dragPointerId !== event.pointerId
        ) {
            return;
        }

        const movementX =
            event.clientX - state.dragStartX;

        const movementY =
            event.clientY - state.dragStartY;

        state.translateX =
            state.translateStartX + movementX;

        state.translateY =
            state.translateStartY + movementY;

        state.mode = "custom";

        requestRender();

        event.preventDefault();
    }

    /**
     * Finaliza o movimento ou gesto.
     */
    function handlePointerEnd(event) {
        state.activePointers.delete(
            event.pointerId
        );

        try {
            if (
                elements.stage.hasPointerCapture(
                    event.pointerId
                )
            ) {
                elements.stage.releasePointerCapture(
                    event.pointerId
                );
            }
        } catch (error) {
            /**
             * A captura pode já ter sido liberada.
             */
        }

        if (state.activePointers.size >= 2) {
            startPinchGesture();
            return;
        }

        state.pinchStart = null;

        if (state.activePointers.size === 1) {
            const remainingEntry =
                Array.from(
                    state.activePointers.entries()
                )[0];

            const [
                remainingPointerId,
                remainingPointer
            ] = remainingEntry;

            state.isDragging = true;
            state.dragPointerId =
                remainingPointerId;

            state.dragStartX =
                remainingPointer.x;

            state.dragStartY =
                remainingPointer.y;

            state.translateStartX =
                state.translateX;

            state.translateStartY =
                state.translateY;

            elements.stage.classList.add(
                "is-dragging"
            );

            return;
        }

        state.isDragging = false;
        state.dragPointerId = null;

        elements.stage?.classList.remove(
            "is-dragging"
        );

        requestRender();
    }

    /**
     * Duplo clique para alternar entre
     * visão ajustada e visão ampliada.
     */
    function handleDoubleClick(event) {
        if (!state.imageLoaded) {
            return;
        }

        const anchor =
            getPointRelativeToStage(
                event.clientX,
                event.clientY
            );

        const isNearFit =
            state.scale <=
            state.fitScale * 1.15;

        if (isNearFit) {
            const targetScale = Math.max(
                1,
                state.fitScale * 2
            );

            setScale(
                targetScale,
                anchor
            );
        } else {
            fitImageToStage();
        }
    }

    /**
     * Movimenta a imagem usando o teclado.
     */
    function panBy(x, y) {
        if (!state.imageLoaded) {
            return;
        }

        state.translateX += x;
        state.translateY += y;

        state.mode = "custom";

        requestRender();
    }

    /**
     * Alterna a tela cheia do visualizador.
     */
    async function toggleViewerFullscreen() {
        if (!elements.viewer) {
            return;
        }

        try {
            if (
                document.fullscreenElement ===
                elements.viewer
            ) {
                await document.exitFullscreen();
            } else {
                await elements.viewer.requestFullscreen();
            }
        } catch (error) {
            console.error(
                "Não foi possível alterar a tela cheia do visualizador.",
                error
            );
        }
    }

    /**
     * Atualiza o botão de tela cheia.
     */
    function updateFullscreenButton() {
        if (!elements.fullscreenButton) {
            return;
        }

        const isFullscreen =
            document.fullscreenElement ===
            elements.viewer;

        elements.fullscreenButton.classList.toggle(
            "active",
            isFullscreen
        );

        const label =
            elements.fullscreenButton.querySelector(
                ".viewer-button-label"
            );

        if (label) {
            label.textContent = isFullscreen
                ? "Sair da tela cheia"
                : "Tela cheia";
        }

        elements.fullscreenButton.title =
            isFullscreen
                ? "Sair da tela cheia"
                : "Abrir visualizador em tela cheia";

        if (
            state.isOpen &&
            state.imageLoaded &&
            state.mode === "fit"
        ) {
            window.requestAnimationFrame(
                fitImageToStage
            );
        }
    }

    /**
     * Mantém o foco dentro do visualizador.
     */
    function trapFocus(event) {
        if (
            event.key !== "Tab" ||
            !state.isOpen
        ) {
            return;
        }

        const focusableElements =
            elements.viewer.querySelectorAll(
                [
                    "button:not(:disabled)",
                    "[href]",
                    "input:not(:disabled)",
                    "select:not(:disabled)",
                    "textarea:not(:disabled)",
                    '[tabindex]:not([tabindex="-1"])'
                ].join(",")
            );

        const visibleFocusableElements =
            Array.from(focusableElements).filter(
                function isVisible(element) {
                    return (
                        element.offsetWidth > 0 ||
                        element.offsetHeight > 0
                    );
                }
            );

        if (
            visibleFocusableElements.length === 0
        ) {
            return;
        }

        const firstElement =
            visibleFocusableElements[0];

        const lastElement =
            visibleFocusableElements[
                visibleFocusableElements.length - 1
            ];

        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {
            event.preventDefault();
            lastElement.focus();
        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {
            event.preventDefault();
            firstElement.focus();
        }
    }

    /**
     * Atalhos do visualizador.
     *
     * O listener utiliza a fase de captura para impedir que
     * o app.js também processe as mesmas teclas.
     */
    function handleViewerKeyboard(event) {
        if (!state.isOpen) {
            return;
        }

        trapFocus(event);

        const key = event.key;

        const handledKeys = [
            "Escape",
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "+",
            "=",
            "-",
            "_",
            "0",
            "1",
            "2",
            "f",
            "F"
        ];

        if (handledKeys.includes(key)) {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
        }

        switch (key) {
            case "Escape":
                if (
                    document.fullscreenElement ===
                    elements.viewer
                ) {
                    document
                        .exitFullscreen()
                        .catch(function handleError(error) {
                            console.error(error);
                        });
                } else {
                    closeViewer();
                }
                break;

            case "+":
            case "=":
                zoomIn();
                break;

            case "-":
            case "_":
                zoomOut();
                break;

            case "0":
                resetViewer();
                break;

            case "1":
                showActualSize();
                break;

            case "2":
                fitImageToStage();
                break;

            case "ArrowLeft":
                panBy(
                    settings.keyboardPanStep,
                    0
                );
                break;

            case "ArrowRight":
                panBy(
                    -settings.keyboardPanStep,
                    0
                );
                break;

            case "ArrowUp":
                panBy(
                    0,
                    settings.keyboardPanStep
                );
                break;

            case "ArrowDown":
                panBy(
                    0,
                    -settings.keyboardPanStep
                );
                break;

            case "f":
            case "F":
                toggleViewerFullscreen();
                break;

            default:
                break;
        }
    }

    /**
     * Recalcula a imagem após redimensionamento.
     */
    function handleWindowResize() {
        if (
            !state.isOpen ||
            !state.imageLoaded
        ) {
            return;
        }

        if (state.mode === "fit") {
            fitImageToStage();
        } else {
            requestRender();
        }
    }

    /**
     * Abre o visualizador pelo teclado na imagem principal.
     */
    function handleMainImageKeyboard(event) {
        if (
            event.key !== "Enter" &&
            event.key !== " "
        ) {
            return;
        }

        event.preventDefault();
        openCurrentScreen();
    }

    /**
     * Registra todos os eventos.
     */
    function bindEvents() {
        elements.openViewerButton?.addEventListener(
            "click",
            openCurrentScreen
        );

        elements.mainScreenImage?.addEventListener(
            "click",
            openCurrentScreen
        );

        elements.mainScreenImage?.addEventListener(
            "keydown",
            handleMainImageKeyboard
        );

        elements.closeButton?.addEventListener(
            "click",
            closeViewer
        );

        elements.zoomInButton?.addEventListener(
            "click",
            zoomIn
        );

        elements.zoomOutButton?.addEventListener(
            "click",
            zoomOut
        );

        elements.fitButton?.addEventListener(
            "click",
            fitImageToStage
        );

        elements.actualSizeButton?.addEventListener(
            "click",
            showActualSize
        );

        elements.resetButton?.addEventListener(
            "click",
            resetViewer
        );

        elements.fullscreenButton?.addEventListener(
            "click",
            toggleViewerFullscreen
        );

        elements.stage?.addEventListener(
            "wheel",
            handleWheel,
            {
                passive: false
            }
        );

        elements.stage?.addEventListener(
            "pointerdown",
            handlePointerDown
        );

        elements.stage?.addEventListener(
            "pointermove",
            handlePointerMove
        );

        elements.stage?.addEventListener(
            "pointerup",
            handlePointerEnd
        );

        elements.stage?.addEventListener(
            "pointercancel",
            handlePointerEnd
        );

        elements.stage?.addEventListener(
            "lostpointercapture",
            handlePointerEnd
        );

        elements.stage?.addEventListener(
            "dblclick",
            handleDoubleClick
        );

        document.addEventListener(
            "keydown",
            handleViewerKeyboard,
            true
        );

        document.addEventListener(
            "fullscreenchange",
            updateFullscreenButton
        );

        window.addEventListener(
            "resize",
            handleWindowResize
        );
    }

    /**
     * Inicialização.
     */
    function init() {
        if (!validateElements()) {
            return;
        }

        bindEvents();
        updateStatus();
        updateFullscreenButton();
    }

    /**
     * API pública.
     *
     * Pode ser usada pelo app.js ou pelo console:
     *
     * healthCorpViewer.open(...)
     * healthCorpViewer.close()
     * healthCorpViewer.zoomIn()
     * healthCorpViewer.fit()
     */
    window.healthCorpViewer = {
        open: openViewer,
        openCurrent: openCurrentScreen,
        close: closeViewer,

        zoomIn,
        zoomOut,

        fit: fitImageToStage,
        actualSize: showActualSize,
        reset: resetViewer,

        fullscreen: toggleViewerFullscreen,

        getState: function getViewerState() {
            return {
                isOpen: state.isOpen,
                scale: state.scale,
                fitScale: state.fitScale,
                translateX: state.translateX,
                translateY: state.translateY,
                mode: state.mode,
                source: state.currentSource
            };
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