"use client"; // Говорим Next.js, что этот код должен выполняться в браузере

import { useState, useEffect } from "react";

export default function TestPage() {
    const [usersData, setUsersData] = useState<any>(null);

    // useEffect выполнится один раз при загрузке страницы
    useEffect(() => {
        // Делаем запрос к нашему Python-бэкенду!
        fetch("http://localhost:8000/api/users")
            .then(res => res.json())
            .then(data => setUsersData(data))
            .catch(err => console.error("Ошибка связи с бэкендом:", err));
    }, []);

    return (
        <div style={{ padding: "50px", fontFamily: "sans-serif" }}>
            <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
                Тест связи с FastAPI Бэкендом 🚀
            </h1>

            <div style={{ background: "#1e1e1e", padding: "20px", borderRadius: "10px" }}>
                <pre style={{ color: "#00ff00" }}>

                    {JSON.stringify(usersData, null, 2) || "Загрузка данных с сервера..."}
                </pre>
            </div>
        </div>
    );
}