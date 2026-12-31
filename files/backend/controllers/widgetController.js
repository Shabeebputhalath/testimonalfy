import { widgetService } from '../services/widgetService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createWidget = asyncHandler(async (req, res) => {
  const widget = await widgetService.createWidget(
    req.user?.id,
    req.params.projectId,
    req.body
  );

  res.status(201).json({
    success: true,
    message: 'Widget created successfully',
    widget,
  });
});

export const listWidgets = asyncHandler(async (req, res) => {
  const result = await widgetService.listWidgets(
    req.user?.id,
    req.params.projectId,
    req.query
  );

  res.status(200).json({
    success: true,
    ...result,
  });
});

export const getWidgetById = asyncHandler(async (req, res) => {
  const widget = await widgetService.getWidgetById(req.user?.id, req.params.id);

  res.status(200).json({
    success: true,
    widget,
  });
});

export const updateWidget = asyncHandler(async (req, res) => {
  const widget = await widgetService.updateWidget(
    req.user?.id,
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: 'Widget updated successfully',
    widget,
  });
});

export const deleteWidget = asyncHandler(async (req, res) => {
  const widget = await widgetService.deleteWidget(req.user?.id, req.params.id);

  res.status(200).json({
    success: true,
    message: 'Widget deleted successfully',
    widget,
  });
});

export const getWidgetEmbedCode = asyncHandler(async (req, res) => {
  const embed = await widgetService.getWidgetEmbedCode(
    req.user?.id,
    req.params.id
  );

  res.status(200).json({
    success: true,
    embed,
  });
});
