import { projectService } from '../services/projectService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.listByOwner(req.user?.id);
  res.status(200).json({ success: true, data: projects });
});

export const createProject = asyncHandler(async (req, res) => {
  const project = await projectService.create(req.user?.id, req.body);
  res.status(201).json({ success: true, data: project });
});

export const getProject = asyncHandler(async (req, res) => {
  const project = await projectService.getById(req.user?.id, req.params.projectId);
  res.status(200).json({ success: true, data: project });
});
