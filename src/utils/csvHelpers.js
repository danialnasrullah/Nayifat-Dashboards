/**
 * Cleans a string value to be used as a number.
 * Handles currency symbols ($, SAR), percentages (%), and commas.
 * numeric strings are returned as numbers.
 * Non-numeric strings are returned as is.
 */
export const cleanNumber = (val) => {
    if (typeof val === 'number') return val;
    if (!val) return 0;

    // Check if it's a pure string that shouldn't be converted (like dates or names)
    // We assume if it has ONLY digits, commas, dots, $, %, or -, it's a number candidate.
    const isNumberCandidate = /^[0-9.,$%\-\s]+$/.test(val);

    if (!isNumberCandidate) return val;

    // Remove $ and ,
    const cleaned = val.toString().replace(/[$,]/g, '').replace('%', '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? val : num;
};

/**
 * Transforms an array of CSV row objects by converting numeric strings to actual numbers.
 * @param {Array} data - Array of objects from PapaParse
 * @returns {Array} - Transformed data
 */
export const autoTypeNumbers = (data) => {
    return data.map(row => {
        const newRow = {};
        Object.keys(row).forEach(key => {
            const val = row[key];
            // Try to auto-convert if it looks like a number
            // But prefer manually handling specific fields if needed
            // For generic charts, we usually want to convert everything except 'name'/'date'
            if (key.toLowerCase() === 'name' || key.toLowerCase() === 'date' || key.toLowerCase() === 'month' || key.toLowerCase() === 'sector' || key.toLowerCase() === 'stage') {
                newRow[key] = val;
            } else {
                // Attempt conversion
                const potentialNum = Number(val.replace ? val.replace(/[$,]/g, '').replace('%', '') : val);
                if (!isNaN(potentialNum) && val.trim() !== '') {
                    newRow[key] = potentialNum;
                } else {
                    newRow[key] = val;
                }
            }
        });
        return newRow;
    });
};
