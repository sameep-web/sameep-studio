let lenisInstance = null;

export const setLenis = (l) => {
    lenisInstance = l;
};

export const getLenis = () => lenisInstance;

export const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisInstance) lenisInstance.scrollTo(el, { offset: -70, duration: 1.2 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export const scrollTop = () => {
    if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
};
