import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Table } from "antd";

export default function Posts() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["posts"],
        queryFn: () => axios.get("https://jsonplaceholder.typicode.com/posts").then(r => r.data),
    });

    if (isLoading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка</p>;

    const columns = [
        { title: "ID", dataIndex: "id", key: "id" },
        { title: "Title", dataIndex: "title", key: "title" },
        { title: "Body", dataIndex: "body", key: "body" },
    ];

    return <Table dataSource={data.slice(0, 10)} columns={columns} rowKey="id" />;
}
