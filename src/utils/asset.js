const imageModules = import.meta.glob('../assets/images/**/*', {
    eager: true,
    query: '?url',
    import: 'default',
});

export const getAssetUrl = (path) => {
    const key = `../assets/images/${path}`;
    return imageModules[key] ?? new URL(key, import.meta.url).href;
};
