const {nodeFileTrace} = require("@vercel/nft");

const files = [
	process.cwd() + "/node_modules/polyfill-library-a/lib/index.js",
	process.cwd() + "/node_modules/polyfill-library-b/lib/index.js",
];

(async () => {
	const _fileTrace = await nodeFileTrace(files, {
		"conditions": ["production", "node"],
		"base": "/",
		"processCwd": process.cwd(),
		"exportsOnly": true
	});
})();
