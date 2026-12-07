import { cache } from 'react';
import { list } from '@vercel/blob';

/** Lista os blobs de um prefixo uma única vez por requisição. */
const listBlobs = cache(async (prefix: string) => {
    try {
        const { blobs } = await list({ prefix });
        return blobs;
    } catch (error){
        console.error(`[blob] falha ao listar "${prefix}":`, error);
        return [];
    }
});

/** Retorna a URL de um arquivo no Vercel Blob ou o fallback local. */
export async function getBlobUrl(prefix: string, fileName: string, fallback: string) {
    const blobs = await listBlobs(prefix);
    return blobs.find((b) => b.pathname.includes(fileName))?.url ?? fallback;
}
