interface User {
    id: number;
    name: string;
    role: "admin" | "user";
}

const testUser: User = {
    id: 1,
    name: "Alois",
    role: "admin"
}

console.log(testUser);