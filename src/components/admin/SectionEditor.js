/* eslint-disable @next/next/no-img-element */
'use client';

import { PHOTO_SLOT_LABELS } from '@/lib/card-content';
import ImageField from './ImageField';
import {
  Checkbox,
  ColorInput,
  Field,
  NumberInput,
  SelectInput,
  TextArea,
  TextInput,
} from './fields';
import { PHOTO_SLOT_OPTIONS, SECTION_FIELDS } from './section-fields';

function GroupTitle({ children }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wide text-[#2f313d]/70">
      {children}
    </p>
  );
}

export default function SectionEditor({ sectionKey, value, onChange, cardId }) {
  const fields = SECTION_FIELDS[sectionKey] ?? [];
  const section = value ?? {};

  const setField = (key, next) => onChange({ ...section, [key]: next });

  const setArrayItem = (key, index, next) => {
    const list = Array.isArray(section[key]) ? [...section[key]] : [];
    list[index] = next;
    setField(key, list);
  };

  const setObjectItem = (key, index, itemKey, next) => {
    const list = Array.isArray(section[key]) ? section[key] : [];
    setField(
      key,
      list.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [itemKey]: next } : item
      )
    );
  };

  function renderField(field) {
    const id = `${sectionKey}-${field.key}`;

    switch (field.type) {
      case 'text':
        return (
          <Field key={id} label={field.label} hint={field.hint}>
            <TextInput
              value={section[field.key]}
              onChange={(next) => setField(field.key, next)}
            />
          </Field>
        );

      case 'textarea':
        return (
          <Field key={id} label={field.label} hint={field.hint}>
            <TextArea
              rows={field.rows ?? 6}
              value={section[field.key]}
              onChange={(next) => setField(field.key, next)}
            />
          </Field>
        );

      case 'color':
        return (
          <Field key={id} label={field.label} hint={field.hint}>
            <ColorInput
              value={section[field.key]}
              onChange={(next) => setField(field.key, next)}
            />
          </Field>
        );

      case 'checkbox':
        return (
          <Checkbox
            key={id}
            checked={section[field.key]}
            onChange={(next) => setField(field.key, next)}
            label={field.label}
          />
        );

      case 'select':
        return (
          <Field key={id} label={field.label} hint={field.hint}>
            <SelectInput
              value={section[field.key]}
              onChange={(next) => setField(field.key, next)}
              options={field.options}
            />
          </Field>
        );

      case 'image':
        return (
          <ImageField
            key={id}
            cardId={cardId}
            label={field.label}
            hint={field.hint}
            value={section[field.key]}
            onChange={(next) => setField(field.key, next)}
          />
        );

      case 'text-list': {
        const list = Array.isArray(section[field.key]) ? section[field.key] : [];
        return (
          <div key={id} className="flex flex-col gap-3">
            <GroupTitle>{field.label}</GroupTitle>
            {list.map((item, index) => (
              <Field
                key={`${id}-${index}`}
                label={field.itemLabel?.(index) ?? `Item ${index + 1}`}
              >
                {field.multiline ? (
                  <TextArea
                    rows={field.rows ?? 4}
                    value={item}
                    onChange={(next) => setArrayItem(field.key, index, next)}
                  />
                ) : (
                  <TextInput
                    value={item}
                    onChange={(next) => setArrayItem(field.key, index, next)}
                  />
                )}
              </Field>
            ))}
          </div>
        );
      }

      case 'image-list': {
        const list = Array.isArray(section[field.key]) ? section[field.key] : [];
        return (
          <div key={id} className="flex flex-col gap-3">
            <GroupTitle>{field.label}</GroupTitle>
            {list.map((item, index) => (
              <ImageField
                key={`${id}-${index}`}
                cardId={cardId}
                label={field.itemLabel?.(index) ?? `Foto ${index + 1}`}
                value={item}
                onChange={(next) => setArrayItem(field.key, index, next)}
              />
            ))}
          </div>
        );
      }

      case 'photo-map': {
        const photos = section[field.key] ?? {};
        return (
          <div key={id} className="flex flex-col gap-3">
            <GroupTitle>{field.label}</GroupTitle>
            {field.hint ? (
              <p className="-mt-2 text-xs text-[#2f313d]/50">{field.hint}</p>
            ) : null}
            {Object.entries(PHOTO_SLOT_LABELS).map(([slot, label]) => (
              <ImageField
                key={`${id}-${slot}`}
                cardId={cardId}
                label={label}
                value={photos[slot]}
                onChange={(next) => setField(field.key, { ...photos, [slot]: next })}
              />
            ))}
          </div>
        );
      }

      case 'object-list': {
        const list = Array.isArray(section[field.key]) ? section[field.key] : [];
        return (
          <div key={id} className="flex flex-col gap-3">
            <GroupTitle>{field.label}</GroupTitle>
            {list.map((item, index) => (
              <div
                key={`${id}-${index}`}
                className="flex flex-col gap-3 rounded-xl border border-black/10 bg-[#faf8f3] p-3"
              >
                <p className="text-xs font-semibold text-[#2f313d]/60">
                  {field.itemLabel?.(index) ?? `Item ${index + 1}`}
                </p>
                {field.fields.map((sub) =>
                  sub.type === 'select' ? (
                    <Field key={sub.key} label={sub.label}>
                      <SelectInput
                        value={item?.[sub.key]}
                        onChange={(next) =>
                          setObjectItem(field.key, index, sub.key, next)
                        }
                        options={sub.options}
                      />
                    </Field>
                  ) : (
                    <Field key={sub.key} label={sub.label}>
                      <TextInput
                        value={item?.[sub.key]}
                        onChange={(next) =>
                          setObjectItem(field.key, index, sub.key, next)
                        }
                      />
                    </Field>
                  )
                )}
              </div>
            ))}
          </div>
        );
      }

      case 'polaroid-list': {
        const list = Array.isArray(section[field.key]) ? section[field.key] : [];
        const photos = section.photos ?? {};

        return (
          <div key={id} className="flex flex-col gap-3">
            <GroupTitle>{field.label}</GroupTitle>
            {field.hint ? (
              <p className="-mt-2 text-xs text-[#2f313d]/50">{field.hint}</p>
            ) : null}
            {list.map((polaroid, index) => (
              <div
                key={`${id}-${index}`}
                className="grid gap-3 rounded-xl border border-black/10 bg-[#faf8f3] p-3 sm:grid-cols-[1fr_110px]"
              >
                <div className="flex flex-col gap-3">
                  <p className="text-xs font-semibold text-[#2f313d]/60">
                    Polaroid {index + 1}
                  </p>
                  <Field label="Foto">
                    <SelectInput
                      value={polaroid?.photo}
                      onChange={(next) =>
                        setObjectItem(field.key, index, 'photo', next)
                      }
                      options={PHOTO_SLOT_OPTIONS}
                    />
                  </Field>
                  <Field label="Kemiringan (derajat)">
                    <NumberInput
                      min={-30}
                      max={30}
                      step={1}
                      value={polaroid?.rotate}
                      onChange={(next) =>
                        setObjectItem(field.key, index, 'rotate', next)
                      }
                    />
                  </Field>
                </div>

                {photos[polaroid?.photo] ? (
                  <img
                    src={photos[polaroid.photo]}
                    alt=""
                    className="h-24 w-full rounded-lg border border-black/10 bg-white object-cover sm:h-full"
                  />
                ) : null}
              </div>
            ))}
          </div>
        );
      }

      default:
        return null;
    }
  }

  return <div className="flex flex-col gap-5">{fields.map(renderField)}</div>;
}
