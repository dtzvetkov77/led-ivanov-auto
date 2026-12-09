-- Clean up car models: fix typos, merge chassis-code duplicates.
-- For each (make, old, new): if `new` already exists for that make, move
-- product links to it and delete `old`; otherwise rename `old` to `new`.
do $$
declare
  r   record;
  mk  uuid;
  src uuid;
  dst uuid;
begin
  for r in
    select * from (values
      -- Audi: bare chassis codes duplicate full names
      ('Audi','4F','A6 4F'), ('Audi','8P','A3 8P'), ('Audi','8R','Q5 8R'),
      ('Audi','B5','A4 B5'), ('Audi','B6','A4 B6'), ('Audi','B7','A4 B7'),
      ('Audi','B8','A4 B8'), ('Audi','B8.5','A4 B8.5'), ('Audi','B9','A4 B9'),
      ('Audi','C4','A6 C4'), ('Audi','C5','A6 C5'), ('Audi','C6','A6 C6'),
      ('Audi','C7','A6 C7'),
      -- Audi: Cyrillic "А" instead of Latin "A"
      ('Audi','А3','A3'), ('Audi','А4','A4'), ('Audi','А6','A6'),
      ('Audi','TTRS','TT RS'),
      -- Opel
      ('Opel','Crosa D','Corsa D'),
      -- Volkswagen
      ('Volkswagen','Sciroocco','Scirocco'), ('Volkswagen','GTI','Golf GTI'),
      -- Toyota
      ('Toyota','Carmy','Camry'), ('Toyota','Carmy Solara','Camry Solara'),
      ('Toyota','Corola Venso','Corolla Verso'), ('Toyota','Land Crusier','Land Cruiser'),
      ('Toyota','Urban Crusier','Urban Cruiser'), ('Toyota','Stralet','Starlet'),
      ('Toyota','Vitz&amp;Echo','Vitz & Echo'),
      -- Nissan
      ('Nissan','Armanda','Armada'), ('Nissan','X-Terra','Xterra'), ('Nissan','Nacara','Navara'),
      -- Kia
      ('Kia','Carnaval','Carnival'),
      -- Hyundai
      ('Hyundai','Calloper','Galloper'), ('Hyundai','Sontamo','Santamo'),
      -- Renault
      ('Renault','Grand Espance','Grand Espace'), ('Renault','Symol','Symbol'),
      -- Subaru
      ('Subaru','Impeza','Impreza'), ('Subaru','XV &amp; Crosstrek','XV & Crosstrek'),
      -- Smart / GMC
      ('Smart','FowTwo','ForTwo'), ('GMC','Safri','Safari'),
      -- Honda
      ('Honda','CRV','CR-V'), ('Honda','HRV','HR-V'),
      -- Mazda
      ('Mazda','CX 3','CX-3'), ('Mazda','CX 5','CX-5'), ('Mazda','CX 7','CX-7'),
      ('Mazda','CX 9','CX-9'), ('Mazda','CX 30','CX-30'), ('Mazda','CX 60','CX-60'),
      -- Lexus
      ('Lexus','Es300','ES300'), ('Lexus','Es330','ES330'), ('Lexus','Gs300','GS300'),
      ('Lexus','Gs400','GS400'), ('Lexus','Gs430','GS430'), ('Lexus','Is200','IS200'),
      ('Lexus','Is300','IS300'), ('Lexus','SC 430','SC430'),
      -- Mercedes
      ('Mercedes','Cl203','CL203')
    ) as v(make, old_name, new_name)
  loop
    select id into mk from makes where name = r.make;
    if mk is null then continue; end if;

    select id into src from models where make_id = mk and name = r.old_name;
    if src is null then continue; end if;

    select id into dst from models where make_id = mk and name = r.new_name;
    if dst is null then
      update models set name = r.new_name where id = src;
    else
      insert into product_models (product_id, model_id)
        select product_id, dst from product_models where model_id = src
        on conflict do nothing;
      delete from models where id = src;
    end if;
  end loop;
end $$;
