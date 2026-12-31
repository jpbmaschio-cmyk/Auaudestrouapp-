import { useState } from "react";
import { Dog, Camera } from "lucide-react";
import { norm, day } from "./data";
import { levels, profile, type ViewProps } from "./training";
export function Portrait({ value }: { value: string }) {
  return value.startsWith("data:image/jpeg;base64,") ? (
    <img src={value} alt="Foto do cão" className="dogpic" />
  ) : (
    <span className="dogpic">
      <Dog size={32} />
    </span>
  );
}
async function resize(file: File) {
  if (
    !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
    file.size > 6 * 1024 * 1024
  )
    throw Error();
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 288;
    const size = Math.min(img.width, img.height);
    canvas
      .getContext("2d")!
      .drawImage(
        img,
        (img.width - size) / 2,
        (img.height - size) / 2,
        size,
        size,
        0,
        0,
        288,
        288,
      );
    return canvas.toDataURL("image/jpeg", 0.78);
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function Editor({
  d,
  update,
  route,
  index,
  finish,
}: ViewProps & { index: number; finish: () => void }) {
  const t = d,
    dog = t.profiles[index] ?? profile();
  const [image, setImage] = useState(dog.photo),
    [busy, wait] = useState(false),
    [error, warn] = useState("");
  return (
    <form
      onInvalid={(e) => {
        const panel = (e.target as HTMLElement).closest("details");
        if (panel) panel.open = true;
      }}
      className="dogform"
      onSubmit={(e) => {
        e.preventDefault();
        const f = e.currentTarget,
          v = Object.fromEntries(
            Array.from(new FormData(f), ([k, x]) => [k, String(x).trim()]),
          );
        if (
          !v.name ||
          t.dogs.some((s, i) => index !== i && norm(s) === norm(v.name))
        )
          return warn("Use um nome diferente para cada cão.");
        if (!v.breed || !v.goal || !v.behavior || !v.learned)
          return warn(
            "Complete os campos obrigatórios. Se necessário, escreva Nenhum.",
          );
        if (filterPersonal(v))
          return warn("Não inclua contatos ou documentos.");
        const next = {
          ...dog,
          level: +v.level,
          start: dog.goal === v.goal && dog.start ? dog.start : day(),
          breed: v.breed,
          age: v.age,
          size: v.size,
          traits: v.traits,
          behavior: v.behavior,
          background: v.background,
          learned: v.learned,
          goal: v.goal,
          photo: image,
        };
        const ok = update(
          (x) => {
            const owner = x;
            if (index < 0) {
              owner.dogs.push(v.name);
              owner.profiles.push(next);
            } else {
              owner.dogs[index] = v.name;
              owner.profiles[index] = next;
            }
          },
          index < 0 ? "Cão cadastrado" : "Perfil atualizado",
        );
        if (ok) {
          finish();
          location.hash = "academia/" + (index < 0 ? t.dogs.length : index);
        }
      }}
    >
      <h3>{index < 0 ? "Novo cão" : "Editar perfil"}</h3>
      <p>
        Os dados ficam neste aparelho. Use fotos apenas do cão, sem pessoas,
        placas ou endereços.
      </p>
      <div className="portrait">
        <Portrait value={image} />
        <label>
          <Camera size={17} /> Foto local
          <input
            aria-label="Foto do cão"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              wait(true);
              warn("");
              try {
                setImage(await resize(file));
              } catch {
                warn("Escolha um arquivo JPG, PNG ou WebP de até 6 MB.");
              } finally {
                wait(false);
              }
            }}
          />
        </label>
      </div>
      {image && (
        <button type="button" onClick={() => setImage("")}>
          Remover foto
        </button>
      )}
      <label>
        Nome do cão
        <input
          name="name"
          required
          maxLength={36}
          defaultValue={t.dogs[index]}
        />
      </label>
      <div>
        <h3>Perfil de treinamento</h3>
        <label>
          Raça
          <input
            name="breed"
            list="racas"
            autoComplete="off"
            required
            maxLength={55}
            defaultValue={dog.breed}
            placeholder="Pesquise ou digite a raça"
          />
        </label>
        <button
          type="button"
          onClick={(e) => {
            const form = e.currentTarget.form!;
            const field = form.elements.namedItem("breed") as HTMLInputElement;
            field.value = "Sem raça definida (SRD)";
            field.focus();
          }}
        >
          Sem raça definida
        </button>
        <label>
          Idade em anos (ex. 0,5 para seis meses)
          <input
            name="age"
            required
            type="number"
            step="0.1"
            min="0"
            max="35"
            defaultValue={dog.age}
          />
        </label>
        <label>
          Porte
          <select required name="size" defaultValue={dog.size}>
            <option value="">Selecione</option>
            {["Pequeno", "Médio", "Grande", "Gigante"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <datalist id="racas">
          {"Sem raça definida (SRD)|Akita|American Bully|Australian Shepherd|Basenji|Basset Hound|Beagle|Bernese|Bichon Frisé|Border Collie|Borzoi|Boxer|Buldogue Francês|Buldogue Inglês|Bull Terrier|Cane Corso|Chihuahua|Chow Chow|Cocker Spaniel|Collie|Corgi|Dachshund|Dálmata|Dobermann|Dogue Alemão|Fila Brasileiro|Fox Paulistinha|Golden Retriever|Greyhound|Husky Siberiano|Jack Russell Terrier|Labrador Retriever|Lhasa Apso|Maltês|Mastim|Pastor Alemão|Pastor Belga|Pequinês|Pinscher|Pit Bull|Poodle|Pug|Rottweiler|Samoieda|São Bernardo|Schnauzer|Shar Pei|Shiba Inu|Shih Tzu|Spitz Alemão|Terra Nova|Weimaraner|Whippet|Yorkshire Terrier"
            .split("|")
            .map((s) => (
              <option key={s} value={s} />
            ))}
        </datalist>
        <label>
          Nível de adestramento
          <select
            required
            name="level"
            defaultValue={dog.level < 0 ? "" : dog.level}
          >
            <option value="">Escolha um nível</option>
            {levels.map((s, i) => (
              <option key={s} value={i}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <p>
          Descreva as habilidades, os objetivos e os comportamentos. Se ainda
          não houver, escreva “Nenhum”.
        </p>
        {(
          [
            ["traits", "Personalidade"],
            ["behavior", "Comportamentos a melhorar"],
            ["background", "Histórico de adestramento"],
            ["learned", "Habilidades aprendidas"],
            ["goal", "Objetivos personalizados"],
          ] as const
        ).map(([k, title]) => (
          <label key={k}>
            {title}
            <textarea
              required={["goal", "behavior", "learned"].includes(k)}
              name={k}
              maxLength={450}
              defaultValue={dog[k]}
            />
          </label>
        ))}
      </div>
      {error && <p role="alert">{error}</p>}
      <button className="primary" disabled={busy}>
        {busy
          ? "Preparando foto…"
          : index < 0
            ? "Cadastrar cão"
            : "Salvar perfil do cão"}
      </button>
      {index >= 0 && (
        <button type="button" onClick={finish}>
          Cancelar edição
        </button>
      )}
    </form>
  );
}
export const filterPersonal = (v: Record<string, string>) =>
  Object.values(v).some((s) => /@|(?:\d[.() -]*){10}/.test(s));
export function DogList(props: ViewProps) {
  const { d, update } = props,
    t = d;
  const [editing, edit] = useState(-1),
    [version, reset] = useState(0),
    [error, warn] = useState("");
  function finish() {
    edit(-1);
    reset((n) => n + 1);
    warn("");
  }
  return (
    <>
      <h2>Meus cães</h2>
      {t.dogs.map((name, i) => {
        const dog = t.profiles[i];
        return editing === i ? (
          <Editor key={"edit" + i} {...props} index={i} finish={finish} />
        ) : (
          <article key={i}>
            <div className="portrait">
              <Portrait value={dog.photo} />
              <div>
                <strong>{name}</strong>
                <small>
                  {[dog.breed, dog.age && dog.age + " ano(s)", dog.size]
                    .filter(Boolean)
                    .join(" • ") || "Complete o perfil"}
                </small>
              </div>
            </div>
            <p>{dog.goal || "Adicione o objetivo e as preferências do cão."}</p>
            <details>
              <summary>Perfil e histórico</summary>
              {[dog.traits, dog.behavior, dog.background, dog.learned].map(
                (s, j) => (
                  <p key={j}>
                    <b>
                      {
                        [
                          "Personalidade",
                          "Comportamento",
                          "Treinos anteriores",
                          "Habilidades",
                        ][j]
                      }
                    </b>{" "}
                    {s || "—"}
                  </p>
                ),
              )}
            </details>
            <a className="view" href={"#academia/" + i}>
              Plano de treinamento
            </a>
            <a className="view" href={"#evolucao/" + i}>
              Evolução e conquistas
            </a>
            <div className="actions">
              <button
                onClick={() => {
                  edit(i);
                  requestAnimationFrame(() =>
                    document.querySelector(".dogform")?.scrollIntoView(),
                  );
                }}
              >
                Editar
              </button>
              <button
                onClick={() => {
                  if (
                    !confirm(
                      "Remover o perfil, a foto e o progresso deste cão?",
                    )
                  )
                    return;
                  update((x) => {
                    x.dogs.splice(i, 1);
                    x.profiles.splice(i, 1);
                  }, "Cão removido");
                  finish();
                }}
              >
                Remover
              </button>
            </div>
          </article>
        );
      })}
      {error && <p role="alert">{error}</p>}
      {editing < 0 && (
        <Editor key={version} {...props} index={-1} finish={finish} />
      )}
    </>
  );
}
