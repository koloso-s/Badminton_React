import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Download_data = () => {
    const navigate = useNavigate();
    const started = useRef(false);

    useEffect(() => {
        if (started.current) return;
        started.current = true;

        const downloadJSON = (data, filename) => {
            const blob = new Blob(
                [JSON.stringify(data, null, 2)],
                { type: "application/json;charset=utf-8" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = `${filename}.json`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            // Zwolnij URL po rozpoczęciu pobierania
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        };

        const downloadAll = async () => {
            try {
                const responses = await Promise.all([
                    axios.get("http://localhost:5000/api/results/podstawowa"),
                    axios.get("http://localhost:5000/api/results/średniozaawansowana"),
                    axios.get("http://localhost:5000/api/results/zaawansowana"),
                    axios.get("http://localhost:5000/api/players/podstawowa"),
                    axios.get("http://localhost:5000/api/players/średniozaawansowana"),
                    axios.get("http://localhost:5000/api/players/zaawansowana"),
                ]);

                const filenames = [
                    "results_podstawowa",
                    "results_sredniozaawansowana",
                    "results_zaawansowana",
                    "players_podstawowa",
                    "players_sredniozaawansowana",
                    "players_zaawansowana",
                ];

                responses.forEach((response, index) => {
                    downloadJSON(response.data, filenames[index]);
                });
            } catch (error) {
                console.error("Błąd pobierania danych:", error);
                alert("Nie udało się pobrać danych z serwera.");
            } finally {
                navigate("/", { replace: true });
            }
        };

        downloadAll();
    }, [navigate]);

    return <p>Przygotowywanie plików do pobrania...</p>;
};

export default Download_data;