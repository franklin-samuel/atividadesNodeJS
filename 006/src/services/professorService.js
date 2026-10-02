import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000'
})

export async function listarProfessores() {

    const response = await api.get('/professores');
    return response.data

}

export async function criarProfessor(professor) {

    const response = await api.post('/professores', professor);
    return response.data

}

export async function excluirProfessor(id) {

    const response = await api.delete(`/professores/${id}`);
    return response.data;

}

