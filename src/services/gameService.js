const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_API_KEY;

export async function getGames() {
    const result = await fetch(`${SUPABASE_URL}/rest/v1/games`, {
        headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
        },
    });

    const text = await result.text();

    if (!result.ok) {
        console.error("ERROR:", text);
        throw new Error(text);
    }

    return text ? JSON.parse(text) : [];
}
export async function addGame(game) {
    const result = await fetch(`${SUPABASE_URL}/rest/v1/games`, {
        method: "POST",
        headers: {
            "Content-Type": 'application/json',
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`

        },
        body: JSON.stringify(game),

    });

    const text = await result.text();

    if (!result.ok) {
        console.error("ERROR:", text);
        throw new Error(text);
    }

    return text ? JSON.parse(text) : null;;
}

export async function deleteGame(id) {
    await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${id}`, {
        method: "DELETE",
        headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
        }
    })
}