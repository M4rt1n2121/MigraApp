import React, { useState } from 'react';

const MigraMobilePage = ({ language = 'es' }) => {
  const [activeTab, setActiveTab] = useState('ubicacion');

  // Traducciones
  const translations = {
    es: {
      title: "🚐 Migra Móvil",
      subtitle: "Consulta las próximas ubicaciones y agenda tu turno",
      ubicaciones: "📍 Próximas Ubicaciones",
      agenda: "📅 Mi Turno Agendado",
      proximasUbicaciones: "Próximas Ubicaciones del Migra Móvil",
      ubicacion: "Ubicación",
      fecha: "Fecha",
      horario: "Horario",
      direccion: "Dirección",
      municipio: "Municipio",
      cuposDisponibles: "cupos disponibles de",
      agendarTurno: "Agendar Turno",
      miTurno: "Mi Turno Agendado",
      turnoConfirmado: "✅ Turno Confirmado",
      codigoTurno: "Código de turno",
      hora: "Hora",
      estado: "Estado",
      confirmado: "Confirmado",
      cancelarTurno: "Cancelar Turno",
      noTurnos: "No tienes turnos agendados",
      instrucciones: "Selecciona una ubicación para agendar tu turno",
      agendarPara: "Agendar Turno -",
      nombre: "Nombre completo",
      cedula: "Cédula de identidad",
      email: "Email",
      telefono: "Teléfono",
      tramite: "Trámite",
      consulta: "Consulta General",
      residencia: "Solicitud de Residencia",
      visa: "Solicitud de Visa",
      documentacion: "Permiso de Menor",
      cancelar: "Cancelar",
      confirmarTurno: "Confirmar Turno",
      turnoAgendado: "Turno agendado exitosamente para"
    },
    en: {
      title: "🚐 Migra Mobile",
      subtitle: "Check upcoming locations and schedule your appointment",
      ubicaciones: "📍 Upcoming Locations",
      agenda: "📅 My Scheduled Appointment",
      proximasUbicaciones: "Upcoming Migra Mobile Locations",
      ubicacion: "Location",
      fecha: "Date",
      horario: "Schedule",
      direccion: "Address",
      municipio: "Municipality",
      cuposDisponibles: "slots available out of",
      agendarTurno: "Schedule Appointment",
      miTurno: "My Scheduled Appointment",
      turnoConfirmado: "✅ Appointment Confirmed",
      codigoTurno: "Appointment code",
      hora: "Time",
      estado: "Status",
      confirmado: "Confirmed",
      cancelarTurno: "Cancel Appointment",
      noTurnos: "You have no scheduled appointments",
      instrucciones: "Select a location to schedule your appointment",
      agendarPara: "Schedule Appointment -",
      nombre: "Full name",
      cedula: "ID number",
      email: "Email",
      telefono: "Phone",
      tramite: "Procedure",
      consulta: "General Inquiry",
      residencia: "Residence Application",
      visa: "Visa Application",
      documentacion: "Minor Permit",
      cancelar: "Cancel",
      confirmarTurno: "Confirm Appointment",
      turnoAgendado: "Appointment successfully scheduled for"
    },
    pt: {
      title: "🚐 Migra Móvel",
      subtitle: "Consulte os próximos locais e agende seu horário",
      ubicaciones: "📍 Próximos Locais",
      agenda: "📅 Meu Horário Agendado",
      proximasUbicaciones: "Próximos Locais do Migra Móvel",
      ubicacion: "Localização",
      fecha: "Data",
      horario: "Horário",
      direccion: "Endereço",
      municipio: "Município",
      cuposDisponibles: "vagas disponíveis de",
      agendarTurno: "Agendar Horário",
      miTurno: "Meu Horário Agendado",
      turnoConfirmado: "✅ Horário Confirmado",
      codigoTurno: "Código do horário",
      hora: "Hora",
      estado: "Status",
      confirmado: "Confirmado",
      cancelarTurno: "Cancelar Horário",
      noTurnos: "Você não tem horários agendados",
      instrucciones: "Selecione um local para agendar seu horário",
      agendarPara: "Agendar Horário -",
      nombre: "Nome completo",
      cedula: "Número de identidade",
      email: "Email",
      telefono: "Telefone",
      tramite: "Trâmite",
      consulta: "Consulta Geral",
      residencia: "Solicitação de Residência",
      visa: "Solicitação de Visto",
      documentacion: "Permissão de Menor",
      cancelar: "Cancelar",
      confirmarTurno: "Confirmar Horário",
      turnoAgendado: "Horário agendado com sucesso para"
    },
    fr: {
      title: "🚐 Migra Mobile",
      subtitle: "Consultez les prochains emplacements et prenez rendez-vous",
      ubicaciones: "📍 Prochains Emplacements",
      agenda: "📅 Mon Rendez-vous Planifié",
      proximasUbicaciones: "Prochains Emplacements du Migra Mobile",
      ubicacion: "Emplacement",
      fecha: "Date",
      horario: "Horaire",
      direccion: "Adresse",
      municipio: "Municipalité",
      cuposDisponibles: "créneaux disponibles sur",
      agendarTurno: "Prendre Rendez-vous",
      miTurno: "Mon Rendez-vous Planifié",
      turnoConfirmado: "✅ Rendez-vous Confirmé",
      codigoTurno: "Code du rendez-vous",
      hora: "Heure",
      estado: "Statut",
      confirmado: "Confirmé",
      cancelarTurno: "Annuler le Rendez-vous",
      noTurnos: "Vous n'avez pas de rendez-vous planifié",
      instrucciones: "Sélectionnez un emplacement pour prendre rendez-vous",
      agendarPara: "Prendre Rendez-vous -",
      nombre: "Nom complet",
      cedula: "Numéro d'identité",
      email: "Email",
      telefono: "Téléphone",
      tramite: "Démarche",
      consulta: "Consultation Générale",
      residencia: "Demande de Résidence",
      visa: "Demande de Visa",
      documentacion: "Permis pour Mineur",
      cancelar: "Annuler",
      confirmarTurno: "Confirmer le Rendez-vous",
      turnoAgendado: "Rendez-vous planifié avec succès pour"
    },
    zh: {
      title: "🚐 移动移民服务",
      subtitle: "查询即将到来的地点并预约您的时间",
      ubicaciones: "📍 即将到来的地点",
      agenda: "📅 我的预约",
      proximasUbicaciones: "移动移民服务即将到来的地点",
      ubicacion: "地点",
      fecha: "日期",
      horario: "时间",
      direccion: "地址",
      municipio: "市政区域",
      cuposDisponibles: "个可用名额，总共",
      agendarTurno: "预约时间",
      miTurno: "我的预约",
      turnoConfirmado: "✅ 预约已确认",
      codigoTurno: "预约代码",
      hora: "时间",
      estado: "状态",
      confirmado: "已确认",
      cancelarTurno: "取消预约",
      noTurnos: "您没有预定的预约",
      instrucciones: "选择一个地点来预约您的时间",
      agendarPara: "预约 -",
      nombre: "全名",
      cedula: "身份证号码",
      email: "电子邮件",
      telefono: "电话",
      tramite: "手续类型",
      consulta: "一般咨询",
      residencia: "居留申请",
      visa: "签证申请",
      documentacion: "未成年人许可",
      cancelar: "取消",
      confirmarTurno: "确认预约",
      turnoAgendado: "成功为以下地点预约"
    }
  };

  const t = translations[language] || translations.es;

  // Datos de ejemplo - ubicaciones futuras del Migra Móvil
  const ubicacionesFuturas = [
    {
      id: 1,
      fecha: '2024-12-15',
      dia: language === 'es' ? 'Lunes 15 de Diciembre' : 
           language === 'en' ? 'Monday, December 15' :
           language === 'pt' ? 'Segunda-feira, 15 de Dezembro' :
           language === 'fr' ? 'Lundi 15 Décembre' : '12月15日 星期一',
      horario: '09:00 - 16:00',
      ubicacion: language === 'es' ? 'Plaza Independencia, Montevideo' :
                language === 'en' ? 'Independence Square, Montevideo' :
                language === 'pt' ? 'Praça da Independência, Montevidéu' :
                language === 'fr' ? 'Place de l\'Indépendance, Montevideo' : '独立广场, 蒙得维的亚',
      direccion: 'Av. 18 de Julio 1450',
      municipio: 'Montevideo',
      cuposDisponibles: 15,
      cuposTotales: 30
    },
    {
      id: 2,
      fecha: '2024-12-16',
      dia: language === 'es' ? 'Martes 16 de Diciembre' : 
           language === 'en' ? 'Tuesday, December 16' :
           language === 'pt' ? 'Terça-feira, 16 de Dezembro' :
           language === 'fr' ? 'Mardi 16 Décembre' : '12月16日 星期二',
      horario: '10:00 - 17:00',
      ubicacion: language === 'es' ? 'Mercado Agrícola' :
                language === 'en' ? 'Agricultural Market' :
                language === 'pt' ? 'Mercado Agrícola' :
                language === 'fr' ? 'Marché Agricole' : '农产品市场',
      direccion: 'Av. Millán 2700',
      municipio: 'Montevideo',
      cuposDisponibles: 8,
      cuposTotales: 25
    },
    {
      id: 3,
      fecha: '2024-12-17',
      dia: language === 'es' ? 'Miércoles 17 de Diciembre' : 
           language === 'en' ? 'Wednesday, December 17' :
           language === 'pt' ? 'Quarta-feira, 17 de Dezembro' :
           language === 'fr' ? 'Mercredi 17 Décembre' : '12月17日 星期三',
      horario: '08:30 - 15:30',
      ubicacion: language === 'es' ? 'Complejo América' :
                language === 'en' ? 'America Complex' :
                language === 'pt' ? 'Complexo América' :
                language === 'fr' ? 'Complexe América' : '美洲综合大楼',
      direccion: 'Av. Garzón 1500',
      municipio: 'Montevideo',
      cuposDisponibles: 22,
      cuposTotales: 35
    }
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#1976d2', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          {t.title}
        </h1>
        <p>{t.subtitle}</p>
      </div>

      {/* Tabs de Navegación */}
      <div style={{ display: 'flex', marginBottom: '20px', borderBottom: '1px solid #ddd' }}>
        <button
          onClick={() => setActiveTab('ubicacion')}
          style={{
            padding: '10px 20px',
            border: 'none',
            background: activeTab === 'ubicacion' ? '#1976d2' : 'transparent',
            color: activeTab === 'ubicacion' ? 'white' : '#666',
            cursor: 'pointer',
            borderTopLeftRadius: '5px'
          }}
        >
          {t.ubicaciones}
        </button>
        <button
          onClick={() => setActiveTab('agenda')}
          style={{
            padding: '10px 20px',
            border: 'none',
            background: activeTab === 'agenda' ? '#1976d2' : 'transparent',
            color: activeTab === 'agenda' ? 'white' : '#666',
            cursor: 'pointer',
            borderTopRightRadius: '5px'
          }}
        >
          {t.agenda}
        </button>
      </div>

      {/* Contenido según tab activo */}
      {activeTab === 'ubicacion' ? (
        <UbicacionesView ubicaciones={ubicacionesFuturas} t={t} language={language} />
      ) : (
        <AgendaView t={t} language={language} />
      )}
    </div>
  );
};

// Componente para ver las ubicaciones
const UbicacionesView = ({ ubicaciones, t, language }) => {
  const [ubicacionSeleccionada, setUbicacionSeleccionada] = useState(null);

  return (
    <div>
      <h2>{t.proximasUbicaciones}</h2>
      
      {ubicaciones.map((ubicacion) => (
        <div key={ubicacion.id} style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '15px',
          backgroundColor: '#f9f9f9'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 5px 0', color: '#1976d2' }}>{ubicacion.ubicacion}</h3>
              <p style={{ margin: '2px 0' }}><strong>📅 {ubicacion.dia}</strong></p>
              <p style={{ margin: '2px 0' }}><strong>⏰ {ubicacion.horario}</strong></p>
              <p style={{ margin: '2px 0' }}>📍 {ubicacion.direccion}</p>
              <p style={{ margin: '2px 0' }}>🏢 {ubicacion.municipio}</p>
              <p style={{ margin: '10px 0 0 0', color: ubicacion.cuposDisponibles > 5 ? 'green' : 'orange' }}>
                ✅ {ubicacion.cuposDisponibles} {t.cuposDisponibles} {ubicacion.cuposTotales}
              </p>
            </div>
            
            <button
              onClick={() => setUbicacionSeleccionada(ubicacion)}
              style={{
                padding: '10px 15px',
                backgroundColor: '#1976d2',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              {t.agendarTurno}
            </button>
          </div>
        </div>
      ))}

      {/* Modal de Agendamiento */}
      {ubicacionSeleccionada && (
        <ModalAgendamiento 
          ubicacion={ubicacionSeleccionada}
          onClose={() => setUbicacionSeleccionada(null)}
          t={t}
          language={language}
        />
      )}
    </div>
  );
};

// Componente para ver turnos agendados
const AgendaView = ({ t, language }) => {
  // Datos de ejemplo - turno agendado
  const turnoAgendado = {
    fecha: language === 'es' ? '16 de Diciembre 2024' :
           language === 'en' ? 'December 16, 2024' :
           language === 'pt' ? '16 de Dezembro de 2024' :
           language === 'fr' ? '16 Décembre 2024' : '2024年12月16日',
    ubicacion: language === 'es' ? 'Mercado Agrícola' :
              language === 'en' ? 'Agricultural Market' :
              language === 'pt' ? 'Mercado Agrícola' :
              language === 'fr' ? 'Marché Agricole' : '农产品市场',
    horario: '10:30',
    codigo: 'MM-2024-00123',
    estado: t.confirmado
  };

  return (
    <div>
      <h2>{t.miTurno}</h2>
      
      {turnoAgendado ? (
        <div style={{
          border: '1px solid #4caf50',
          borderRadius: '8px',
          padding: '20px',
          backgroundColor: '#f0f9f0'
        }}>
          <h3 style={{ color: '#4caf50', marginTop: 0 }}>{t.turnoConfirmado}</h3>
          <p><strong>{t.codigoTurno}:</strong> {turnoAgendado.codigo}</p>
          <p><strong>{t.ubicacion}:</strong> {turnoAgendado.ubicacion}</p>
          <p><strong>{t.fecha}:</strong> {turnoAgendado.fecha}</p>
          <p><strong>{t.hora}:</strong> {turnoAgendado.horario}</p>
          <p><strong>{t.estado}:</strong> <span style={{ color: '#4caf50' }}>{turnoAgendado.estado}</span></p>
          
          <button style={{
            padding: '10px 15px',
            backgroundColor: '#ff6b6b',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '10px'
          }}>
            {t.cancelarTurno}
          </button>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>{t.noTurnos}</p>
          <p>{t.instrucciones}</p>
        </div>
      )}
    </div>
  );
};

// Modal para agendar turno
const ModalAgendamiento = ({ ubicacion, onClose, t, language }) => {
  const [datosUsuario, setDatosUsuario] = useState({
    nombre: '',
    cedula: '',
    email: '',
    telefono: '',
    tramite: 'consulta'
  });

  const handleAgendar = () => {
    // Aquí iría la lógica para guardar el turno
    alert(`${t.turnoAgendado} ${ubicacion.ubicacion}`);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        width: '90%',
        maxWidth: '500px'
      }}>
        <h2>{t.agendarPara} {ubicacion.ubicacion}</h2>
        <p><strong>{t.fecha}:</strong> {ubicacion.dia}</p>
        <p><strong>{t.horario}:</strong> {ubicacion.horario}</p>
        
        <div style={{ margin: '20px 0' }}>
          <input 
            type="text" 
            placeholder={t.nombre}
            style={{ width: '100%', padding: '10px', margin: '5px 0' }}
            value={datosUsuario.nombre}
            onChange={(e) => setDatosUsuario({...datosUsuario, nombre: e.target.value})}
          />
          <input 
            type="text" 
            placeholder={t.cedula}
            style={{ width: '100%', padding: '10px', margin: '5px 0' }}
            value={datosUsuario.cedula}
            onChange={(e) => setDatosUsuario({...datosUsuario, cedula: e.target.value})}
          />
          <input 
            type="email" 
            placeholder={t.email}
            style={{ width: '100%', padding: '10px', margin: '5px 0' }}
            value={datosUsuario.email}
            onChange={(e) => setDatosUsuario({...datosUsuario, email: e.target.value})}
          />
          <input 
            type="tel" 
            placeholder={t.telefono}
            style={{ width: '100%', padding: '10px', margin: '5px 0' }}
            value={datosUsuario.telefono}
            onChange={(e) => setDatosUsuario({...datosUsuario, telefono: e.target.value})}
          />
          
          <select 
            style={{ width: '100%', padding: '10px', margin: '5px 0' }}
            value={datosUsuario.tramite}
            onChange={(e) => setDatosUsuario({...datosUsuario, tramite: e.target.value})}
          >
            <option value="consulta">{t.consulta}</option>
            <option value="residencia">{t.residencia}</option>
            <option value="visa">{t.visa}</option>
            <option value="documentacion">{t.documentacion}</option>
          </select>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{ padding: '10px 15px', border: '1px solid #ddd', background: 'white' }}>
            {t.cancelar}
          </button>
          <button onClick={handleAgendar} style={{ padding: '10px 15px', background: '#1976d2', color: 'white', border: 'none' }}>
            {t.confirmarTurno}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MigraMobilePage;