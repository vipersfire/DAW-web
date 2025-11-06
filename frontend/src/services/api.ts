import axios from 'axios';
import {
  AudioProject,
  AudioFile,
  CreateProjectRequest,
  UpdateProjectRequest,
  UpdateAudioFileRequest,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Project APIs
export const projectApi = {
  getAll: async (): Promise<AudioProject[]> => {
    const response = await api.get<AudioProject[]>('/projects');
    return response.data;
  },

  getById: async (id: number): Promise<AudioProject> => {
    const response = await api.get<AudioProject>(`/projects/${id}`);
    return response.data;
  },

  create: async (data: CreateProjectRequest): Promise<AudioProject> => {
    const response = await api.post<AudioProject>('/projects', data);
    return response.data;
  },

  update: async (id: number, data: UpdateProjectRequest): Promise<AudioProject> => {
    const response = await api.put<AudioProject>(`/projects/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}`);
  },
};

// Audio File APIs
export const audioFileApi = {
  upload: async (projectId: number, file: File): Promise<AudioFile> => {
    const formData = new FormData();
    formData.append('audio', file);
    formData.append('projectId', projectId.toString());

    const response = await api.post<AudioFile>('/audio-files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getByProject: async (projectId: number): Promise<AudioFile[]> => {
    const response = await api.get<AudioFile[]>(`/audio-files/project/${projectId}`);
    return response.data;
  },

  getById: async (id: number): Promise<AudioFile> => {
    const response = await api.get<AudioFile>(`/audio-files/${id}`);
    return response.data;
  },

  getDownloadUrl: (id: number): string => {
    return `${API_BASE_URL}/audio-files/${id}/download`;
  },

  update: async (id: number, data: UpdateAudioFileRequest): Promise<AudioFile> => {
    const response = await api.put<AudioFile>(`/audio-files/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/audio-files/${id}`);
  },
};

export default api;
