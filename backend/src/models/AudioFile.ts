import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';
import AudioProject from './AudioProject';

export interface AudioFileAttributes {
  id?: number;
  projectId: number;
  filename: string;
  originalName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  duration?: number;
  sampleRate?: number;
  channels?: number;
  metadata?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

class AudioFile extends Model<AudioFileAttributes> implements AudioFileAttributes {
  public id!: number;
  public projectId!: number;
  public filename!: string;
  public originalName!: string;
  public filePath!: string;
  public fileSize!: number;
  public mimeType!: string;
  public duration?: number;
  public sampleRate?: number;
  public channels?: number;
  public metadata?: any;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AudioFile.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    projectId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'audio_projects',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    filename: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    originalName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    filePath: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fileSize: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    mimeType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    duration: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    sampleRate: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    channels: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'audio_files',
    timestamps: true,
  }
);

// Define associations
AudioProject.hasMany(AudioFile, {
  foreignKey: 'projectId',
  as: 'audioFiles',
});

AudioFile.belongsTo(AudioProject, {
  foreignKey: 'projectId',
  as: 'project',
});

export default AudioFile;
