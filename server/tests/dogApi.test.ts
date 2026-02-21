import { expect, describe, test } from 'vitest'
import request from 'supertest'
import { app } from '../index'


describe('Random Dog Image API', () => {
    test('GET/api/dogs/random returns dog image', async () => {
        const response = await request(app)
            .get('/api/dogs/random')
            
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('success', true)
        expect(response.body).toHaveProperty('data')
        expect(response.body.data).toHaveProperty('imageUrl')
            
    })
})