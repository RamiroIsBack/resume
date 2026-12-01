import React from 'react';
import { useUI } from '../../context/UIContext';
import { ui } from '../../i18n/ui';
import { cauceUrl } from '../../utils/cauceUrl';
import { useCopy } from '../../utils/useCopy';
import { localize } from '../../utils/localize';
import '../../css'; // eslint-disable-line no-unused-vars

function NombreContainer() {
  const { lang } = useUI();
  const t = ui[lang];
  const { profile } = useCopy();
  return (
    <div className='nombre__contaniner'>
      <h3 className='saludo'>{t.greeting}</h3>
      <h3 className='nombre'>{profile.name}</h3>
      <h3 className='puesto'>{localize(profile, 'jobTitle', lang)}</h3>
      <h3 className='puesto puesto__second'>{localize(profile, 'jobTitle2', lang)}</h3>
      <a className='cta__digitalizacion' href={cauceUrl('/')}>
        {t.hireDigitalization}
      </a>
    </div>
  );
}

export default NombreContainer;
