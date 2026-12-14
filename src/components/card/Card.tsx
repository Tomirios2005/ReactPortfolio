import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Proyecto } from '../../types/Index';
import { techBadgeIcon } from '../icons/techBadge';

const ProyectoCard = ({ proyecto }: { proyecto: Proyecto }) => {
  const { t } = useTranslation();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6 }}
      className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 flex flex-col hover:border-purple-500/50 transition-colors group shadow-lg"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="bg-purple-500/10 w-12 h-12 rounded-lg flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
          {proyecto.icono}
        </div>
        {proyecto.linkDeployment && (
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2.5 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden />
            {t('projects.live')}
          </span>
        )}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{proyecto.titulo}</h3>
      <p className="text-slate-400 text-sm mb-6 grow leading-relaxed">{proyecto.desc}</p>
      <ul className="flex flex-wrap gap-2 mb-6" aria-label={t('projects.stack')}>
        {proyecto.tech.map((tech) => (
          <li
            key={tech}
            className="text-[10px] uppercase tracking-widest font-bold text-purple-400 bg-purple-500/5 px-2 py-1 rounded-md border border-purple-500/20 flex items-center gap-1"
          >
            {techBadgeIcon(tech)}
            {tech}
          </li>
        ))}
      </ul>
      <div className="flex gap-3 pt-4 border-t border-slate-800">
        {proyecto.linkGithub && (
        <a
          href={proyecto.linkGithub}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t('projects.code')}: ${proyecto.titulo}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
        >
          <Github size={16} aria-hidden />
          {t('projects.code')}
        </a>
        )}
        {proyecto.linkDeployment && (
          <a
            href={proyecto.linkDeployment}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t('projects.demo')}: ${proyecto.titulo}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors"
          >
            <ExternalLink size={16} aria-hidden />
            {t('projects.demo')}
          </a>
        )}
      </div>
    </motion.article>
  );
};

export default ProyectoCard;
