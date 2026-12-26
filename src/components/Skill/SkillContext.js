import React, { createContext, useContext, useState } from 'react';

const SkillContext = createContext(['', () => {}]);

// The skill that the visitor selected. The skill list, the project cards and the roles share it.
export const SkillProvider = ({ children }) => <SkillContext.Provider value={useState('')}>{children}</SkillContext.Provider>;

export const useSkill = () => useContext(SkillContext);
