// Import the built-in 'fs' and 'path' modules
const fs = require('fs');
const path = require('path');

/**
 * Get all filenames in a directory (non-recursive)
 * @param {string} dirPath - Path to the directory
 * @returns {string[]} - Array of filenames
 */
function getFilenames(dirPath) {
    try {
        // Validate that the path exists and is a directory
        if (!fs.existsSync(dirPath)) {
            throw new Error(`Directory not found: ${dirPath}`);
        }
        if (!fs.statSync(dirPath).isDirectory()) {
            throw new Error(`Path is not a directory: ${dirPath}`);
        }

        // Read directory contents
        const files = fs.readdirSync(dirPath);

        // Filter out directories, keep only files
        return files.filter(file => {
            const fullPath = path.join(dirPath, file);
            return fs.statSync(fullPath).isFile();
        });

    } catch (err) {
        console.error(`Error reading directory: ${err.message}`);
        return [];
    }
}

// Example usage:
const directoryPath = path.join(__dirname, 'images/TAT'); // Change 'myFolder' to your folder name
const filenames = getFilenames(directoryPath);

console.log('Files in directory:', filenames);