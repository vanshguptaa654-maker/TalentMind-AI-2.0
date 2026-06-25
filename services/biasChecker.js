function biasChecker(candidate) {
  if (!candidate) return {};

  const cleanedCandidate = { ...candidate };

  // Remove personal information that can introduce bias
  delete cleanedCandidate.name;
  delete cleanedCandidate.gender;
  delete cleanedCandidate.age;
  delete cleanedCandidate.photo;
  delete cleanedCandidate.image;
  delete cleanedCandidate.profilePicture;
  delete cleanedCandidate.address;
  delete cleanedCandidate.phone;
  delete cleanedCandidate.email;
  delete cleanedCandidate.linkedin;
  delete cleanedCandidate.github;
  delete cleanedCandidate.college;
  delete cleanedCandidate.university;

  return {
    skills: cleanedCandidate.skills || [],
    experienceYears: Number(
      cleanedCandidate.experienceYears || 0
    ),
    projects: cleanedCandidate.projects || [],
    strengths: cleanedCandidate.strengths || [],
    careerLevel: cleanedCandidate.careerLevel || "",
    certifications:
      cleanedCandidate.certifications || [],
    achievements:
      cleanedCandidate.achievements || []
  };
}

module.exports = biasChecker;