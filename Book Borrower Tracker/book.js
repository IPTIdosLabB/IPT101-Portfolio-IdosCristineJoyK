export const book = {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,

    getBookInfo() {
        return `${this.title} by ${this.author} (${this.year})`;
    }
};