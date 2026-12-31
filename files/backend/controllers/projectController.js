import { projectService } from '../services/projectService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createProject = asyncHandler(async (req, res) => {
  const project = await projectService.createProject(req.user?.id, req.body);
  res.status(201).json({
    success: true,
    message: 'Project created successfully',
    project,
  });
});

export const getMyProjects = asyncHandler(async (req, res) => {
  const result = await projectService.getMyProjects(req.user?.id, req.query);
  res.status(200).json({
    success: true,
    ...result,
  });
});

export const getProjectById = asyncHandler(async (req, res) => {
  const project = await projectService.getProjectById(
    req.user?.id,
    req.params.id
  );
  res.status(200).json({
    success: true,
    project,
  });
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await projectService.updateProject(
    req.user?.id,
    req.params.id,
    req.body
  );
  res.status(200).json({
    success: true,
    message: 'Project updated successfully',
    project,
  });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await projectService.deleteProject(
    req.user?.id,
    req.params.id
  );
  res.status(200).json({
    success: true,
    message: 'Project deleted successfully',
    project,
  });
});
