// API served from the camisaleworkep repo (Mexico server).
window.BSCHOOL_API = 'https://api-qwen.tuempleadoia.org';

// Uploaded images live on the API; "img/..." images live in this repository.
window.bschoolImage = function (src, root) {
    return src.startsWith('/api/') ? window.BSCHOOL_API + src : (root || '') + src;
};
