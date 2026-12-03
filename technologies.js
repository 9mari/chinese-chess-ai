// pieceType 使用棋局已有的棋种编码，大小写阵营由赋予时单独校验。
export const technologies = [
    { id: 'pawn-vanguard', name: '先锋', rarity: 'R', pieceType: 'P' },
    { id: 'pawn-sentry', name: '哨卫', rarity: 'R', pieceType: 'P' },
    { id: 'pawn-elite', name: '锐士', rarity: 'SR', pieceType: 'P' }
];

export const openingDraw = {
    count: 3,
    accepts: technology => technology.pieceType === 'P' && ['R', 'SR'].includes(technology.rarity)
};

// 对筛选出的池子做不放回抽样，不改变科技目录。
export function drawTechnologies(pool, { count, accepts }, random = Math.random) {
    const candidates = pool.filter(accepts);
    const size = Math.min(count, candidates.length);
    for (let i = 0; i < size; i++) {
        const index = i + Math.floor(random() * (candidates.length - i));
        [candidates[i], candidates[index]] = [candidates[index], candidates[i]];
    }
    return candidates.slice(0, size);
}
