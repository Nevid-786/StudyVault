import { api } from "../hooks/axiosHook";

class AuthService {
	static async getGoogleClientId() {
		const response = await api.get('/google/config');
		return response.data.clientId;
	}

	static async login(code) {
		const response = await api.post('/google/code', {
			code
		});

		return response.data;
	}
    static async currentUser(){
        const res= await api.get("/google/me");
        return res;
    }

	static async logout() {
		await api.post('/google/logout');
	}
}

export default AuthService;
