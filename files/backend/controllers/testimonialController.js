import { testimonialService } from '../services/testimonialService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.createTestimonial(
    req.user?.id,
    req.params.projectId,
    req.body
  );

  res.status(201).json({
    success: true,
    message: 'Testimonial created successfully',
    testimonial,
  });
});

export const listProjectTestimonials = asyncHandler(async (req, res) => {
  const result = await testimonialService.listProjectTestimonials(
    req.user?.id,
    req.params.projectId,
    req.query
  );

  res.status(200).json({
    success: true,
    ...result,
  });
});

export const getTestimonialById = asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.getTestimonialById(
    req.user?.id,
    req.params.id
  );

  res.status(200).json({
    success: true,
    testimonial,
  });
});

export const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.updateTestimonial(
    req.user?.id,
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: 'Testimonial updated successfully',
    testimonial,
  });
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.deleteTestimonial(
    req.user?.id,
    req.params.id
  );

  res.status(200).json({
    success: true,
    message: 'Testimonial deleted successfully',
    testimonial,
  });
});
