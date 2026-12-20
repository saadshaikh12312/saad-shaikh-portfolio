import React, { useState } from 'react';
import { projectsData } from '../../data/projects';
import ProjectScreenshotDialog from '../../components/ui/ProjectScreenshotDialog';
import Container from '../../components/layout/Container';
import SectionWrapper from '../../components/layout/SectionWrapper';
import SectionHeading from '../../components/common/SectionHeading';
import ProjectCard from '../../components/ui/ProjectCard';

export default function Projects() {
  const [selectedImageModal, setSelectedImageModal] = useState(null);
  const [activeImageIndexes, setActiveImageIndexes] = useState({
    wonderlust: 0,
    bookloop: 0
  });

  const nextImage = (projectId, total) => {
    setActiveImageIndexes(prev => ({
      ...prev,
      [projectId]: (prev[projectId] + 1) % total
    }));
  };

  const prevImage = (projectId, total) => {
    setActiveImageIndexes(prev => ({
      ...prev,
      [projectId]: (prev[projectId] - 1 + total) % total
    }));
  };

  const setImage = (projectId, index) => {
    setActiveImageIndexes(prev => ({
      ...prev,
      [projectId]: index
    }));
  };

  return (
    <SectionWrapper id="projects">
      <Container>
        
        {/* Section Header */}
        <SectionHeading
          eyebrow="FEATURED PROJECTS"
          title="Featured Work"
          description="Production-grade full-stack web applications featuring complete CRUD operations, MVC architecture, secure authentication, and cloud integrations."
          className="max-w-3xl mb-6 sm:mb-12"
        />

        {/* Compact Projects List */}
        <div className="space-y-6 sm:space-y-10">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              currentImgIndex={activeImageIndexes[project.id] || 0}
              onPrevImage={() => prevImage(project.id, project.images.length)}
              onNextImage={() => nextImage(project.id, project.images.length)}
              onSetImage={(idx) => setImage(project.id, idx)}
              onExpandModal={(image, trigger) => setSelectedImageModal({ image, trigger })}
            />
          ))}
        </div>

      </Container>

      {/* Fullscreen Lightbox Modal */}
      {selectedImageModal && (
        <ProjectScreenshotDialog
          image={selectedImageModal.image}
          trigger={selectedImageModal.trigger}
          onClose={() => setSelectedImageModal(null)}
        />
      )}

    </SectionWrapper>
  );
}
