import React from 'react';
import { Plus, Sparkles } from 'lucide-react';

const ProjectsPage = ({ projects, setShowAddProjectModal, generateTestimonial, isGeneratingTestimonial, showAddProjectModal, AddProjectModal, handleAddProject, showTestimonialModal, TestimonialModal, testimonialText, setShowTestimonialModal }) => (
  <div className="p-4 sm:p-6 lg:p-8 space-y-6">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-2xl font-bold text-gray-800">My Projects</h2>
      <button
        onClick={() => setShowAddProjectModal(true)}
        className="bg-indigo-600 text-white px-4 py-2 rounded-full font-semibold shadow-md hover:bg-indigo-700 transition-colors flex items-center"
      >
        <Plus size={16} className="mr-1" /> Add Project
      </button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.length > 0 ? (
        projects.map((project) => (
          <div key={project.id} className="bg-white rounded-2xl shadow-lg p-5">
            <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{project.description}</p>
            <div className={`mt-3 text-xs font-medium px-3 py-1 rounded-full w-fit ${
              project.status === 'In Progress' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'
            }`}>
              {project.status}
            </div>
            {project.status === 'Completed' && (
              <button
                onClick={() => generateTestimonial(project)}
                disabled={isGeneratingTestimonial}
                className="mt-3 flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGeneratingTestimonial ? 'Generating...' : <><Sparkles size={16} className="mr-1" /> Generate Testimonial ✨</>}
              </button>
            )}
          </div>
        ))
      ) : (
        <div className="col-span-full text-center text-gray-500 p-8 rounded-xl bg-white shadow-lg">
          No projects yet. Add your first one to get started!
        </div>
      )}
    </div>
    {showAddProjectModal && <AddProjectModal onAddProject={handleAddProject} onClose={() => setShowAddProjectModal(false)} />}
    {showTestimonialModal && <TestimonialModal text={testimonialText} onClose={() => setShowTestimonialModal(false)} />}
  </div>
);

export default ProjectsPage;
