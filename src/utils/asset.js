const imageModules = import.meta.glob('../assets/images/**/*', {
    eager: true,
    as: 'url',
});

export const getAssetUrl = (path) => {
    const key = `../assets/images/${path}`;
    return imageModules[key] ?? new URL(key, import.meta.url).href;
};
