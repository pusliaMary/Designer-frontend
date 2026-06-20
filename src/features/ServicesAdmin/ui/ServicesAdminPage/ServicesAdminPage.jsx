import { Pencil, Trash2, CirclePlus } from "lucide-react";
import { Stack } from "@/shared/ui/Stack";
import { ServicesItem } from "@/entities/services";
import { Modal } from "@/shared/ui/Modal";
import { Button } from "@/shared/ui/Button";
import { LangSwitcher } from "@/features/LangSwitcher";
import { Skeleton } from "@/shared/ui/Skeleton";
import { Select } from "@/shared/ui/Select";
import { ServiceForm } from "../ServiceForm/ServiceForm";
import { useServicesAdminData } from "../../lib/useServicesAdminData";
import { useServicesAdminMutations } from "../../lib/useServicesAdminMutations";
import { useServicesAdminModal } from "../../lib/useServicesAdminModal";
import styles from "./ServicesAdminPage.module.scss";

export const ServicesAdminPage = () => {
    const {
        lang,
        servicesData,
        isLoading,
        error,
        favoriteValue,
        options,
    } = useServicesAdminData();
        
    const {
        deletingId,
        isDeleteLoading,
        handleDeleteService,
        handleChangeFavorite,
    } = useServicesAdminMutations({ lang });

    const {
        isOpen,
        toggleModal,
        serviceId,
        serviceData,
        isLoadingData,
        handleEditService,
        handleOpenCreateModal,
        handleFormSuccess,
    } = useServicesAdminModal();

if (error) return null;

    return (
    <Stack direction="column" align="start" gap="32" fullWidth>
        <LangSwitcher />

        <Select
        label="MOST POPULAR"
        options={options}
        value={favoriteValue}
        onChange={handleChangeFavorite}
        />

        {isLoading ? (
        <Stack direction="column" gap="40" fullWidth>
            {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} height="10vh" />
            ))}
        </Stack>
        ) : (
        <Stack direction="column" gap="24" fullWidth>
            {Array.isArray(servicesData?.services) &&
            servicesData.services.map((item) => (
                <ServicesItem key={item._id} item={item} value={favoriteValue}>
                <Stack gap="16" className={styles.actionIcons}>
                    <Button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleEditService(item._id);
                    }}
                    >
                    <Pencil strokeWidth={1.5} size={25} />
                    </Button>

                    <Button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteService(item._id);
                    }}
                    isLoading={isDeleteLoading && deletingId === item._id}
                    >
                    <Trash2 strokeWidth={1.5} size={25} />
                    </Button>
                </Stack>
                </ServicesItem>
            ))}
        </Stack>
        )}

        <Button className={styles.addNewPack} onClick={handleOpenCreateModal}>
        <CirclePlus size={35} />
        </Button>

        {isOpen && (
        <Modal toggleModal={toggleModal}>
            <ServiceForm
            editingServiceId={serviceId}
            serviceData={serviceData}
            isLoadingData={isLoadingData}
            onSuccess={handleFormSuccess}
            />
        </Modal>
        )}
    </Stack>
    );
};