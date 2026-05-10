import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import { successResponse, handleApiError } from '@/utils/apiResponse';
import { logRequest, logResponse } from '@/utils/logger';
import CourseModel from '@/models/Course';
import ModuleModel from '@/models/Module';
import VideoModel from '@/models/Video';
// import QuestionModel from '@/models/Question';
import AssessmentModel from '@/models/Assessment';

// ─── POST /api/seed — Seed database with sample course + 10 videos ──────────

export async function POST(req: NextRequest) {
  const start = Date.now();
  logRequest('POST', '/api/seed');

  try {
    await connectDB();

    // ── 1. Create a sample course ────────────────────────────────────────────
    const course = await CourseModel.create({
      title: 'Diabetes Management Masterclass',
      description:
        'A comprehensive course covering the latest approaches to Type 2 Diabetes management, from diagnosis through advanced treatment strategies.',
      thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
      level: 'Advanced',
      duration: 180,
    });

    // ── 2. Create modules ────────────────────────────────────────────────────
    const modules = await ModuleModel.insertMany([
      { courseId: course._id, title: 'Introduction & Overview', order: 1 },
      { courseId: course._id, title: 'Pathophysiology & Diagnosis', order: 2 },
      { courseId: course._id, title: 'Treatment Strategies', order: 3 },
    ]);

    // ── 3. Create 10 hardcoded videos ────────────────────────────────────────
    const sampleVideos = [
      {
        courseId: course._id,
        moduleId: null,
        title: 'Welcome to Diabetes Management Masterclass',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400',
        duration: 120,
        type: 'intro' as const,
        order: 0,
      },
      {
        courseId: course._id,
        moduleId: modules[0]._id,
        title: 'Understanding Type 2 Diabetes Epidemiology',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
        duration: 900,
        type: 'lesson' as const,
        order: 1,
      },
      {
        courseId: course._id,
        moduleId: modules[0]._id,
        title: 'Patient Risk Assessment Framework',
        videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=400',
        duration: 1200,
        type: 'lesson' as const,
        order: 2,
      },
      {
        courseId: course._id,
        moduleId: modules[1]._id,
        title: 'Insulin Resistance Mechanisms',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400',
        duration: 1500,
        type: 'lesson' as const,
        order: 3,
      },
      {
        courseId: course._id,
        moduleId: modules[1]._id,
        title: 'HbA1c and Glucose Monitoring Deep Dive',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400',
        duration: 1100,
        type: 'lesson' as const,
        order: 4,
      },
      {
        courseId: course._id,
        moduleId: modules[1]._id,
        title: 'Diagnostic Criteria & Differential Diagnosis',
        videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=400',
        duration: 980,
        type: 'lesson' as const,
        order: 5,
      },
      {
        courseId: course._id,
        moduleId: modules[2]._id,
        title: 'First-Line Pharmacotherapy: Metformin & Beyond',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400',
        duration: 1350,
        type: 'lesson' as const,
        order: 6,
      },
      {
        courseId: course._id,
        moduleId: modules[2]._id,
        title: 'GLP-1 Receptor Agonists in Clinical Practice',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400',
        duration: 1420,
        type: 'lesson' as const,
        order: 7,
      },
      {
        courseId: course._id,
        moduleId: modules[2]._id,
        title: 'Insulin Therapy Initiation & Titration',
        videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1583912267550-d6c2ac3196c0?w=400',
        duration: 1600,
        type: 'lesson' as const,
        order: 8,
      },
      {
        courseId: course._id,
        moduleId: null,
        title: 'Course Summary & Next Steps',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400',
        duration: 300,
        type: 'final' as const,
        order: 9,
      },
    ];

    const videos = await VideoModel.insertMany(sampleVideos);

    // ── 4. Create sample questions ───────────────────────────────────────────
    const questions = await AssessmentModel.insertMany([
      {
        question: 'What is the first-line medication for Type 2 Diabetes?',
        options: ['Insulin', 'Metformin', 'Sulfonylurea', 'GLP-1 RA'],
        correctAnswer: 1,
      },
      {
        question: 'What HbA1c level generally indicates diabetes?',
        options: ['≥5.7%', '≥6.0%', '≥6.5%', '≥7.0%'],
        correctAnswer: 2,
      },
      {
        question: 'Which class of drugs works by mimicking incretin hormones?',
        options: ['SGLT2 inhibitors', 'DPP-4 inhibitors', 'GLP-1 receptor agonists', 'Thiazolidinediones'],
        correctAnswer: 2,
      },
    ]);

    // ── 5. Create assessment ─────────────────────────────────────────────────
    const assessment = await AssessmentModel.create({
      courseId: course._id,
      questions: questions.map((q) => q._id),
    });

    logResponse('POST', '/api/seed', 201, Date.now() - start);

    return successResponse(
      {
        course: course._id,
        modules: modules.length,
        videos: videos.length,
        questions: questions.length,
        assessment: assessment._id,
      },
      'Database seeded successfully with 1 course, 3 modules, 10 videos, 3 questions, and 1 assessment',
      201
    );
  } catch (error) {
    return handleApiError(error, 'POST /api/seed');
  }
}
