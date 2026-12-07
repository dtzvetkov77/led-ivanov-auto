-- Article code (SKU) per product: LIA-1001, LIA-1002, ... auto-assigned, editable in admin.
create sequence if not exists product_sku_seq minvalue 1;

alter table products add column if not exists sku text;

-- Backfill existing products in creation order
with ordered as (
  select id, row_number() over (order by created_at, id) as rn
  from products where sku is null
)
update products p set sku = 'LIA-' || (1000 + o.rn + coalesce((select count(*) from products where sku is not null), 0))
from ordered o where p.id = o.id;

select setval('product_sku_seq', 1000 + (select count(*) from products));

alter table products alter column sku set default ('LIA-' || nextval('product_sku_seq'));

create unique index if not exists products_sku_unique on products (upper(sku));
