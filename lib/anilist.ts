const endpoint = 'https://graphql.anilist.co';
export async function searchAnime(search: string) {
 const query = `query ($search: String) { Page(perPage: 18) { media(search: $search, type: ANIME, sort: POPULARITY_DESC) { id title { romaji english } coverImage { large } averageScore episodes description seasonYear } } }`;
 const res = await fetch(endpoint, { method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body:JSON.stringify({query,variables:{search}}), cache:'no-store' });
 if (!res.ok) throw new Error('AniList request failed');
 return (await res.json()).data.Page.media;
}
