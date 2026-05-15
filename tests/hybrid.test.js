import { describe, it, expect } from 'vitest';
import { multiply4, invert4, getViewMatrix, getProjectionMatrix } from '../hybrid.js'; // テストしたい関数のインポート

describe('Matrix Operations (行列計算)', () => {
    // 単位行列（変化を与えない行列）
    const identity = [
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        0, 0, 0, 1
    ];

    it('multiply4: 単位行列同士の掛け算が単位行列になるか', () => {
        const result = multiply4(identity, identity);
        expect(result).toEqual(identity);
    });

    it('invert4: 単位行列の逆行列が単位行列になるか', () => {
        const result = invert4(identity);
        expect(result).toEqual(identity);
    });

    it('invert4: 特定の移動行列を反転させると逆の移動になるか', () => {
        const moveZ = [
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 5, 1  // Z方向に5移動
        ];
        const inverted = invert4(moveZ);
        expect(inverted[14]).toBeCloseTo(-5); // Z方向の移動が-5になるはず
    });
});

describe('Camera Logic (カメラロジック)', () => {
    it('getViewMatrix: カメラ情報から16要素の行列が生成されるか', () => {
        const mockCamera = {
            id: 0,
            position: [1, 2, 3],
            rotation: [
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 1]
            ]
        };
        const matrix = getViewMatrix(mockCamera);
        expect(matrix).toHaveLength(16);
        expect(matrix[12]).toBe(-1); // position.x * rotation の計算結果（この場合は-1）
    });

    it('getProjectionMatrix: プロジェクション行列が正しく生成されるか', () => {
        const matrix = getProjectionMatrix(1164, 1159, 1959, 1090);
        expect(matrix).toHaveLength(16);
        // 遠クリップ面(zfar)の計算結果が正しいか
        expect(matrix[10]).toBeGreaterThan(1);
    });
});
