import IconGrid from '../components/IconGrid';
import EmergencyButton from '../components/EmergencyButton';
import { homeItems } from '../data/appData';

const Home = ({ language }) => {
  return (
    <div className="page home">
      <div className="welcome-banner">
        <h2>
          {language === 'es' 
            ? 'Bienvenido a Uruguay' 
            : language === 'pt' 
              ? 'Bem-vindo ao Uruguai' 
              : language === 'en'
                ? 'Welcome to Uruguay'
                : language === 'fr'
                  ? 'Bienvenue en Uruguay'
                  : '欢迎来到乌拉圭'
          }
        </h2>
        <p>
          {language === 'es' 
            ? 'Esta aplicación te ayudará a encontrar servicios, hacer trámites y conectarte con la comunidad'
            : language === 'pt' 
              ? 'Este aplicativo irá ajudá-lo a encontrar serviços, realizar tramites e conectar-se com a comunidade'
              : language === 'en'
                ? 'This application will help you find services, complete procedures and connect with the community'
                : language === 'fr'
                  ? 'Cette application vous aidera à trouver des services, effectuer des démarches et vous connecter avec la communauté'
                  : '此应用程序将帮助您查找服务、完成手续并与社区联系'
          }
        </p>
      </div>

      <IconGrid items={homeItems} language={language} />
      
      <div className="emergency-section">
        <EmergencyButton language={language} />
      </div>

      <div className="quick-guide">
        <h3>
          {language === 'es' 
            ? 'Tus primeros 7 días en Uruguay'
            : language === 'pt' 
              ? 'Seus primeiros 7 dias no Uruguai'
              : language === 'en'
                ? 'Your first 7 days in Uruguay'
                : language === 'fr'
                  ? 'Vos premiers 7 jours en Uruguay'
                  : '在乌拉圭的前7天'
          }
        </h3>
        <div className="guide-steps">
          <div className="step">
            <span className="step-number">1</span>
            <p>
              {language === 'es' 
                ? 'Registra tu entrada en Migración'
                : language === 'pt' 
                  ? 'Registre sua entrada na Migração'
                  : language === 'en'
                    ? 'Register your entry at Migration'
                    : language === 'fr'
                      ? 'Enregistrez votre entrée à la Migration'
                      : '在移民局登记您的入境'
              }
            </p>
          </div>
          <div className="step">
            <span className="step-number">2</span>
            <p>
              {language === 'es' 
                ? 'Solicita tu cédula de identidad'
                : language === 'pt' 
                  ? 'Solicite sua cédula de identidade'
                  : language === 'en'
                    ? 'Apply for your identity card'
                    : language === 'fr'
                      ? 'Demandez votre carte d\'identité'
                      : '申请您的身份证'
              }
            </p>
          </div>
          <div className="step">
            <span className="step-number">3</span>
            <p>
              {language === 'es' 
                ? 'Accede a servicios de salud'
                : language === 'pt' 
                  ? 'Acesse serviços de saúde'
                  : language === 'en'
                    ? 'Access health services'
                    : language === 'fr'
                      ? 'Accédez aux services de santé'
                      : '获取医疗服务'
              }
            </p>
          </div>
          <div className="step">
            <span className="step-number">4</span>
            <p>
              {language === 'es' 
                ? 'Inscribe a tus hijos en la escuela'
                : language === 'pt' 
                  ? 'Inscreva seus filhos na escola'
                  : language === 'en'
                    ? 'Enroll your children in school'
                    : language === 'fr'
                      ? 'Inscrivez vos enfants à l\'école'
                      : '为您的孩子办理学校入学'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;