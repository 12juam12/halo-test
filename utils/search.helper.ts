export class SearchHelper {
    static getRandomSearchTerm(): string {
        const terms = ['iphone', 'notebook', 'samsung', 'playstation', 'zapatillas'];
        const randomIndex = Math.floor(Math.random() * terms.length);
        return terms[randomIndex];
    }
}
