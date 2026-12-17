import React from 'react';

const ClientLogos = () => {
  const clients = [
    { name: 'Energenicbatteries', logo: '/clientlogo/Energenicbatteries.png', url: 'https://energenicbatteries.com/' },
    { name: 'zenyt.ai', logo: '/clientlogo/zenyt.png', url: 'https://www.zenyt.ai/' },
    { name: 'Nirmaaninfraa', logo: '/clientlogo/nirmaaninfraa.jpeg', url: 'https://nirmaaninfraa.com/' },
    { name: 'Beaversbasket', logo: '/clientlogo/beavers.png', url: 'https://beaversbasket.com/' },
    { name: 'Saiforex', logo: '/clientlogo/saiforex.png', url: 'https://saiforex.in/' },
    { name: 'Make Home India', logo: '/clientlogo/makehomeindia.png', url: 'https://makehomeindia.com' },
    { name: 'Ashirwad Residency', logo: '/clientlogo/ashirwad.jpeg', url: '#' },
    { name: 'AstroKashi', logo: '/clientlogo/astroKashi.jpeg', url: 'https://astrokashi.in/' },
  ];

  const createLogoElement = (client, index) => (
    <div className="h-12 w-full bg-gradient-to-r from-custom-light to-custom-dark rounded-md flex items-center justify-center border border-custom-primary/20 px-4  ">
      <div className="h-8 w-11 rounded-full bg-white flex items-center justify-center mr-2 overflow-hidden  ">
        <img 
          src={client.logo} 
          alt={client.name} 
          width={32}
          height={32}
          loading="lazy"
          decoding="async"
          className="h-8 w-8 object-contain rounded-full object-cover  "
        />
      </div>
      <div className=" w-full text-custom-primary font-display font-bold text-xs truncate ">{client.name}</div>
    </div>
  );

  // Render the actual logo with the client name
  const renderLogo = (client, index) => (
    <a 
      href={client.url} 
      className="transition-transform hover:scale-105 hover:shadow-md" 
      title={`Visit ${client.name}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {createLogoElement(client, index)}
    </a>
  );

  return (
    <section className="py-16 bg-custom-dark border-y border-custom-primary/10 overflow-hidden ">
      <div className="container-custom">
        <h3 className="text-center text-xl md:text-2xl font-display font-bold mb-10 text-gradient">
          Trusted by Industry Leaders
        </h3>
      </div>

      <div className="client-logos-container">
        <div className="client-logos-slide ">
          {clients.map((client, index) => (
            <div key={index} className="flex-shrink-0 mx-2 ">
              {renderLogo(client, index)}
            </div>
          ))}
        </div>
        
        {/* Duplicate for seamless loop */}
        <div className="client-logos-slide ">
          {clients.map((client, index) => (
            <div key={index + clients.length} className="flex-shrink-0 mx-2 ">
              {renderLogo(client, index)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;