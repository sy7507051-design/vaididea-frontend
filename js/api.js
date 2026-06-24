// api.js
/**
 * Vaididea Frontend API Integration Layer
 * 
 * This file serves as the contract between the frontend UI and the backend services.
 * Backend engineers should implement these methods to connect real data.
 */

const API = {
    // Endpoints configuration
    BASE_URL: '/api/v1',
    
    /**
     * Hospital Metrics
     * Connects to the Hospital Portal Dashboard
     */
    hospital: {
        getDashboardMetrics: async () => {
            // TODO: Connect to backend endpoint
            // return fetch(`${API.BASE_URL}/hospital/metrics`).then(res => res.json());
            
            // Placeholder data matching original UI
            return {
                totalDoctors: 2,
                departments: 0,
                todaysAppointments: 3,
                bedCapacity: 100
            };
        },
        getRecentReviews: async () => {
            return [
                { user: 'suraj', rating: 5, comment: 'no doctor are available currently' }
            ];
        }
    },

    /**
     * Doctor Metrics
     * Connects to the Doctor Portal Dashboard
     */
    doctor: {
        getDashboardMetrics: async () => {
            // TODO: Connect to backend endpoint
            return {
                todaysAppointments: 0,
                completed: 0,
                pending: 0,
                earnings: 0
            };
        }
    },

    /**
     * General Interactions
     */
    auth: {
        login: async (credentials) => {
            // TODO: Implement Auth
            console.log("Login clicked");
        },
        registerHospital: async (data) => {
            // TODO: Implement Registration
            console.log("Register Hospital clicked");
        }
    }
};

window.VaidideaAPI = API;
