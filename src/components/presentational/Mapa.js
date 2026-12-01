import React from 'react';
import { withGoogleMap, GoogleMap, Marker, InfoWindow } from 'react-google-maps';
import { useUI } from '../../context/UIContext';
import { ui } from '../../i18n/ui';
import { useCopy } from '../../utils/useCopy';
import { localize } from '../../utils/localize';

const MAP_STYLES = [
  { featureType: 'landscape.natural', elementType: 'geometry.fill', stylers: [{ visibility: 'on' }, { color: '#e0efef' }] },
  { featureType: 'poi', elementType: 'geometry.fill', stylers: [{ visibility: 'on' }, { hue: '#1900ff' }, { color: '#c0e8e8' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ lightness: 100 }, { visibility: 'simplified' }] },
  { featureType: 'road', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit.line', elementType: 'geometry', stylers: [{ visibility: 'on' }, { lightness: 700 }] },
  { featureType: 'water', elementType: 'all', stylers: [{ color: '#0199b5' }] },
];

function Mapa({ mapInfo }) {
  const { lang } = useUI();
  const t = ui[lang];
  const { profile } = useCopy();
  const { lat, lng, url: MAPS_URL } = profile.map;
  const foto = mapInfo ? mapInfo.urlPic : '';

  function handleClick(url) {
    window.open(url, '_blank');
  }

  return (
    <GoogleMap
      defaultOptions={{ styles: MAP_STYLES }}
      defaultZoom={9}
      defaultCenter={{ lat, lng }}
    >
      <Marker
        position={{ lat, lng }}
        onClick={() => handleClick(MAPS_URL)}
      >
        <InfoWindow>
          <div style={{ maxWidth: 600, padding: 0, margin: 0 }}>
            <img
              role='presentation'
              src={foto}
              className='infoWindow__img'
              alt='foto'
              id='fotoInfoWindow'
              width='60'
              height='58'
              decoding='async'
              style={{ opacity: 0.9, maxHeight: 60, maxWidth: 60, cursor: 'pointer', marginRight: '2px' }}
              onClick={() => handleClick(MAPS_URL)}
            />
            <div className='infoWindow__bio' style={{ padding: 0 }}>
              <h6 style={{ marginTop: 2, marginBottom: 2 }}>{t.iAmIn}</h6>
              <h5 style={{ marginTop: 2, marginBottom: 0 }}>{profile.city}</h5>
              <h6 style={{ marginTop: 2, marginBottom: 2 }}>{localize(profile, 'country', lang)}</h6>
            </div>
          </div>
        </InfoWindow>
      </Marker>
    </GoogleMap>
  );
}

export default withGoogleMap(Mapa);
