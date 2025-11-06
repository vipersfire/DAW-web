import { Request, Response } from 'express';
import { AudioFile } from '../models';
import fs from 'fs';
import path from 'path';

// Upload a new audio file
export const uploadAudioFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { projectId } = req.body;
    const file = req.file;

    if (!file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    if (!projectId) {
      // Clean up uploaded file if projectId is missing
      fs.unlinkSync(file.path);
      res.status(400).json({ error: 'Project ID is required' });
      return;
    }

    const audioFile = await AudioFile.create({
      projectId: parseInt(projectId),
      filename: file.filename,
      originalName: file.originalname,
      filePath: file.path,
      fileSize: file.size,
      mimeType: file.mimetype,
    });

    res.status(201).json(audioFile);
  } catch (error) {
    console.error('Error uploading audio file:', error);
    // Clean up uploaded file on error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'Failed to upload audio file' });
  }
};

// Get all audio files for a project
export const getAudioFilesByProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { projectId } = req.params;

    const audioFiles = await AudioFile.findAll({
      where: { projectId: parseInt(projectId) },
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json(audioFiles);
  } catch (error) {
    console.error('Error fetching audio files:', error);
    res.status(500).json({ error: 'Failed to fetch audio files' });
  }
};

// Get a single audio file by ID
export const getAudioFileById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const audioFile = await AudioFile.findByPk(id);

    if (!audioFile) {
      res.status(404).json({ error: 'Audio file not found' });
      return;
    }

    res.status(200).json(audioFile);
  } catch (error) {
    console.error('Error fetching audio file:', error);
    res.status(500).json({ error: 'Failed to fetch audio file' });
  }
};

// Download/Stream audio file
export const downloadAudioFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const audioFile = await AudioFile.findByPk(id);

    if (!audioFile) {
      res.status(404).json({ error: 'Audio file not found' });
      return;
    }

    const filePath = path.resolve(audioFile.filePath);

    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: 'File not found on server' });
      return;
    }

    res.setHeader('Content-Type', audioFile.mimeType);
    res.setHeader('Content-Disposition', `inline; filename="${audioFile.originalName}"`);

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
  } catch (error) {
    console.error('Error downloading audio file:', error);
    res.status(500).json({ error: 'Failed to download audio file' });
  }
};

// Update audio file metadata
export const updateAudioFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { originalName, duration, sampleRate, channels, metadata } = req.body;

    const audioFile = await AudioFile.findByPk(id);

    if (!audioFile) {
      res.status(404).json({ error: 'Audio file not found' });
      return;
    }

    await audioFile.update({
      originalName: originalName || audioFile.originalName,
      duration: duration !== undefined ? duration : audioFile.duration,
      sampleRate: sampleRate !== undefined ? sampleRate : audioFile.sampleRate,
      channels: channels !== undefined ? channels : audioFile.channels,
      metadata: metadata !== undefined ? metadata : audioFile.metadata,
    });

    res.status(200).json(audioFile);
  } catch (error) {
    console.error('Error updating audio file:', error);
    res.status(500).json({ error: 'Failed to update audio file' });
  }
};

// Delete an audio file
export const deleteAudioFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const audioFile = await AudioFile.findByPk(id);

    if (!audioFile) {
      res.status(404).json({ error: 'Audio file not found' });
      return;
    }

    // Delete the physical file
    const filePath = path.resolve(audioFile.filePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete the database record
    await audioFile.destroy();

    res.status(200).json({ message: 'Audio file deleted successfully' });
  } catch (error) {
    console.error('Error deleting audio file:', error);
    res.status(500).json({ error: 'Failed to delete audio file' });
  }
};
