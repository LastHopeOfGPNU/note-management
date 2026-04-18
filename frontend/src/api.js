const API_BASE_URL = 'http://localhost:8001/api';

class NoteAPI {
    static async getNotes() {
        const response = await fetch(`${API_BASE_URL}/notes`);
        if (!response.ok) {
            throw new Error('获取笔记列表失败');
        }
        return await response.json();
    }

    static async getNote(id) {
        const response = await fetch(`${API_BASE_URL}/notes/${id}`);
        if (!response.ok) {
            throw new Error('获取笔记失败');
        }
        return await response.json();
    }

    static async createNote(note) {
        const response = await fetch(`${API_BASE_URL}/notes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(note),
        });
        if (!response.ok) {
            throw new Error('创建笔记失败');
        }
        return await response.json();
    }

    static async updateNote(id, note) {
        const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(note),
        });
        if (!response.ok) {
            throw new Error('更新笔记失败');
        }
        return await response.json();
    }

    static async deleteNote(id) {
        const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('删除笔记失败');
        }
        return true;
    }
}

export default NoteAPI;
