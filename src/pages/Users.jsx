import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Card } from "antd";

export default function Users() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["users"],
        queryFn: () => axios.get("https://jsonplaceholder.typicode.com/users").then(r => r.data),
    });

    if (isLoading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка</p>;

    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {data.map(user => (
                <Card key={user.id} title={user.name}>
                    <p>Email: {user.email}</p>
                    <p>City: {user.address.city}</p>
                </Card>
            ))}
        </div>
    );
}
